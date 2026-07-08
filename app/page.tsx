import Image from "next/image";
import Link from "next/link";
import CategoryCard from "@/components/product/CategoryCard";
import HomeNewsletter from "@/components/layout/HomeNewsletter";
import { formatVND } from "@/lib/format";
import { getCategories, getProducts } from "@/lib/data/products";
import type { ProductBadge } from "@/lib/mockData";

// Matches ProductCard's badge treatment so featured products look consistent
// whether they're shown here or on the full listing.
const badgeStyles: Record<ProductBadge, string> = {
  sale: "bg-[var(--red-03)] text-white",
  new: "bg-[var(--color-primary)] text-white",
};

const valueProps = [
  { title: "Quality Checked", desc: "Every item inspected before it ships." },
  { title: "Free Shipping", desc: "On every order, no minimum spend." },
  { title: "30-Day Returns", desc: "Full refund, no questions asked." },
  { title: "Secure Checkout", desc: "Your payment details are always protected." },
];

export default async function HomePage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const featuredProducts = products.slice(0, 4);

  return (
    <main>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div>
          <span className="[font:var(--t-action-xs-bold)] uppercase tracking-[0.08em] text-[var(--color-primary)]">
            New Collection
          </span>
          <h1 className="mt-4 max-w-md [font:var(--t-headline-xl)] tracking-[-0.02em] text-[var(--text-default)]">
            Style that fits every moment.
          </h1>
          <p className="mt-4 max-w-sm [font:var(--t-paragraph-default)] text-[var(--text-hint)]">
            Curated fashion, accessories, and tech — thoughtfully chosen, fairly priced, backed
            by easy 30-day returns.
          </p>
          <div className="mt-8 flex gap-3">
            <Link
              href="/products"
              className="rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
            >
              Shop Now
            </Link>
            <Link
              href="/category/new-arrivals"
              className="rounded-md border-2 border-[var(--color-primary)] px-6 py-3 [font:var(--t-action-default-bold)] text-[var(--color-primary)] hover:bg-[var(--pink-09)]"
            >
              New Arrivals
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[var(--black-03)] md:aspect-square">
          <Image
            src="https://images.pexels.com/photos/4857762/pexels-photo-4857762.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="New season styles"
            fill
            priority
            className="object-cover"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="[font:var(--t-headline-default-bold)] text-[var(--text-default)]">Shop by Category</h2>
          <Link href="/products" className="[font:var(--t-action-s-bold)] text-[var(--color-primary)] hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <CategoryCard
              key={category.slug}
              {...category}
              productCount={products.filter((product) => product.category === category.slug).length}
            />
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 flex items-baseline justify-between">
            <div>
              <span className="[font:var(--t-action-xs-bold)] uppercase text-[var(--color-primary)]">
                Bestsellers
              </span>
              <h2 className="mt-2 [font:var(--t-headline-default-bold)] text-[var(--text-default)]">Loved by our customers</h2>
            </div>
            <Link href="/products" className="[font:var(--t-action-s-bold)] text-[var(--color-primary)] hover:underline">
              Shop all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="block transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[var(--black-03)]">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  {product.badge && (
                    <span
                      className={`absolute left-3 top-3 rounded px-2 py-1 [font:var(--t-action-xxs-bold)] uppercase ${badgeStyles[product.badge]}`}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="py-3">
                  <div className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">{product.category}</div>
                  <div className="mt-1 [font:var(--t-header-default-bold)] text-[var(--text-default)]">{product.name}</div>
                  <div className="mt-1.5 [font:var(--t-action-s-bold)] text-[var(--text-default)]">
                    {formatVND(product.price)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {valueProps.map((prop) => (
          <div
            key={prop.title}
            className="rounded-2xl bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-light)]"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--pink-09)]">
              <div className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
            </div>
            <div className="[font:var(--t-header-default-bold)] text-[var(--text-default)]">{prop.title}</div>
            <div className="mt-1.5 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">{prop.desc}</div>
          </div>
        ))}
      </section>

      {/* Editorial */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-16 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[var(--black-03)] md:order-2">
          <Image
            src="https://images.pexels.com/photos/5622868/pexels-photo-5622868.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Our approach"
            fill
            className="object-cover"
          />
        </div>
        <div className="md:order-1">
          <span className="[font:var(--t-action-xs-bold)] uppercase text-[var(--color-primary)]">
            Our Approach
          </span>
          <h2 className="mt-3 max-w-sm [font:var(--t-headline-default-bold)] text-[var(--text-default)]">
            Thoughtfully sourced products, delivered with care
          </h2>
          <p className="mt-4 max-w-sm [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
            We work directly with makers and brands we&apos;d shop from ourselves, so every item
            meets a simple bar: quality you can feel, priced fairly.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-block [font:var(--t-action-s-bold)] text-[var(--color-primary)] hover:underline"
          >
            Read our story →
          </Link>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-[var(--pink-09)] px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 [font:var(--t-header-s-semibold)] text-[var(--color-primary)]">★★★★★</div>
          <p className="[font:var(--t-headline-default-bold)] leading-[1.5] text-[var(--text-default)]">
            &quot;Great quality and shipping was faster than expected — this is my new favorite
            shop.&quot;
          </p>
          <div className="mt-4 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">Alex P. — Verified Buyer</div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-lg px-4 py-16 text-center">
        <h2 className="[font:var(--t-header-m-bold)] text-[var(--text-default)]">Get 10% off your first order</h2>
        <p className="mt-2 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
          New arrivals and exclusive offers, straight to your inbox.
        </p>
        <div className="mt-5">
          <HomeNewsletter />
        </div>
      </section>
    </main>
  );
}
