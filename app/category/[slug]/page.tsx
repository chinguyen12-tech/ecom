import Breadcrumb from "@/components/layout/Breadcrumb";
import ProductListingWithFilters from "@/components/product/ProductListingWithFilters";
import {
  getCategoryBySlug,
  getProductsByCategory,
  products,
  type Product,
  type ProductCategory,
} from "@/lib/mockData";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

function humanize(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const parentCategories: ProductCategory[] = ["women", "men", "accessories", "tech", "beauty"];

// The mega menu links to fine-grained sub-categories (e.g. "women-sneakers",
// "bags") that don't exist as their own category in the data — only the 5
// top-level categories do. Rather than always showing an empty page for
// these, narrow the parent category (or the whole catalog, for slugs with no
// parent prefix like "bags") by matching the sub-category keyword against
// each product's name/description.
function resolveCategoryProducts(slug: string): Product[] {
  const exactMatch = getProductsByCategory(slug);
  if (exactMatch.length > 0) return exactMatch;

  const parent = parentCategories.find((category) => slug.startsWith(`${category}-`));
  const keyword = parent ? slug.slice(parent.length + 1) : slug;
  const scoped = parent ? getProductsByCategory(parent) : products;

  const candidates = [keyword, keyword.replace(/es$/, ""), keyword.replace(/s$/, "")].filter(
    Boolean
  );

  return scoped.filter((product) =>
    candidates.some(
      (candidate) =>
        product.name.toLowerCase().includes(candidate) ||
        product.description.toLowerCase().includes(candidate)
    )
  );
}

function resolveProductsForSlug(slug: string): Product[] {
  if (slug === "sale") return products.filter((product) => product.badge === "sale");
  if (slug === "new-arrivals") return products.filter((product) => product.badge === "new");
  return resolveCategoryProducts(slug);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const categoryProducts = resolveProductsForSlug(slug);
  const displayName = category?.name ?? humanize(slug);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: displayName }]} />
      <h1 className="mb-6 mt-4 text-2xl font-semibold">{displayName}</h1>

      <ProductListingWithFilters
        products={categoryProducts}
        basePath={`/category/${slug}`}
        emptyMessage="No products in this category yet."
      />
    </main>
  );
}
