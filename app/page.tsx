import HeroBanner from "@/components/product/HeroBanner";
import CategoryCard from "@/components/product/CategoryCard";
import ProductCard from "@/components/product/ProductCard";
import { categories, products } from "@/lib/mockData";

const heroSlides = [
  {
    id: "summer-sale",
    title: "Summer Sale",
    subtitle: "Up to 50% off select styles",
    imageUrl:
      "https://images.pexels.com/photos/5622868/pexels-photo-5622868.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ctaLabel: "Shop the Sale",
    ctaHref: "/category/men",
  },
  {
    id: "new-arrivals",
    title: "New Arrivals",
    subtitle: "Fresh looks for the season",
    imageUrl:
      "https://images.pexels.com/photos/4857762/pexels-photo-4857762.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ctaLabel: "Shop New Arrivals",
    ctaHref: "/products",
  },
];

const featuredProducts = products.slice(0, 4);

export default function HomePage() {
  return (
    <main>
      <HeroBanner slides={heroSlides} />

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="mb-4 text-xl font-semibold">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <CategoryCard key={category.slug} {...category} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10">
        <h2 className="mb-4 text-xl font-semibold">Featured Products</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>
    </main>
  );
}
