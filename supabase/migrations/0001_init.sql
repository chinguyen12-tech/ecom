-- Initial schema for the ShopNow e-commerce app.
-- Run this once in the Supabase SQL Editor (or via `supabase db push` if using the CLI).

-- =========================================================================
-- profiles
-- =========================================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  email text not null,
  phone text not null default '',
  address text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "select own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Auto-create a profile row for every new auth.users signup, reading
-- name/phone/address out of the metadata passed to supabase.auth.signUp().
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, email, phone, address)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', ''),
    new.email,
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->>'address', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =========================================================================
-- categories
-- =========================================================================
create table public.categories (
  slug text primary key,
  name text not null,
  image_url text not null
);

alter table public.categories enable row level security;

create policy "public read categories" on public.categories
  for select using (true);

-- =========================================================================
-- products
-- =========================================================================
create table public.products (
  id text primary key,
  name text not null,
  description text not null,
  price integer not null,
  original_price integer,
  image_url text not null,
  badge text check (badge in ('sale', 'new')),
  category text not null references public.categories(slug),
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "public read products" on public.products
  for select using (true);

-- =========================================================================
-- reviews (created before the ratings view below, since the view reads it)
-- =========================================================================
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  rating numeric(2, 1) not null check (rating between 1 and 5),
  comment text not null,
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);

alter table public.reviews enable row level security;

create policy "public read reviews" on public.reviews
  for select using (true);

create policy "insert own reviews" on public.reviews
  for insert with check (auth.uid() = user_id);

-- Live-computed rating/review_count, joined from reviews at query time —
-- deliberately not denormalized columns, so it can never go stale.
create view public.products_with_ratings as
select
  p.*,
  coalesce(avg(r.rating), 0)::numeric(3, 2) as rating,
  count(r.id)::int as review_count
from public.products p
left join public.reviews r on r.product_id = p.id
group by p.id;

-- =========================================================================
-- cart_items
-- =========================================================================
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null references public.products(id) on delete cascade,
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

alter table public.cart_items enable row level security;

create policy "manage own cart items" on public.cart_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =========================================================================
-- wishlist_items
-- =========================================================================
create table public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

alter table public.wishlist_items enable row level security;

create policy "manage own wishlist items" on public.wishlist_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =========================================================================
-- orders
-- =========================================================================
create sequence public.order_number_seq start 1001;

create table public.orders (
  id text primary key default lpad(nextval('public.order_number_seq')::text, 4, '0'),
  user_id uuid not null references auth.users(id) on delete cascade,
  placed_at timestamptz not null default now(),
  status text not null default 'placed' check (status in ('placed', 'processing', 'shipped', 'delivered')),
  total integer not null,
  shipping_full_name text not null,
  shipping_phone text not null,
  shipping_address text not null,
  shipping_city text not null,
  payment_method text not null check (payment_method in ('cod', 'credit-card', 'bank-transfer'))
);

alter table public.orders enable row level security;

create policy "select own orders" on public.orders
  for select using (auth.uid() = user_id);

create policy "insert own orders" on public.orders
  for insert with check (auth.uid() = user_id);

-- =========================================================================
-- order_items
-- =========================================================================
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id text not null references public.orders(id) on delete cascade,
  product_id text not null references public.products(id),
  name text not null,
  price integer not null,
  image_url text,
  quantity integer not null check (quantity > 0)
);

alter table public.order_items enable row level security;

create policy "select own order items" on public.order_items
  for select using (
    exists (select 1 from public.orders o where o.id = order_items.order_id and o.user_id = auth.uid())
  );

create policy "insert own order items" on public.order_items
  for insert with check (
    exists (select 1 from public.orders o where o.id = order_items.order_id and o.user_id = auth.uid())
  );
