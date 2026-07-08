-- Run this ONLY if a previous attempt at 0001_init.sql partially failed and
-- left some objects behind. Safe to run even if nothing exists yet.
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();
drop view if exists public.products_with_ratings;
drop table if exists public.order_items;
drop table if exists public.orders;
drop sequence if exists public.order_number_seq;
drop table if exists public.wishlist_items;
drop table if exists public.cart_items;
drop table if exists public.reviews;
drop table if exists public.products;
drop table if exists public.categories;
drop table if exists public.profiles;
