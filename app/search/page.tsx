import Breadcrumb from "@/components/layout/Breadcrumb";
import ProductListingWithFilters from "@/components/product/ProductListingWithFilters";
import { searchProducts } from "@/lib/data/products";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const results = q ? await searchProducts(q) : [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <h1 className="mb-2 mt-4 [font:var(--t-headline-default-bold)]">Search Results</h1>

      {q ? (
        <p className="mb-6 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
          {results.length} result{results.length === 1 ? "" : "s"} for &quot;{q}&quot;
        </p>
      ) : (
        <p className="mb-6 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">Enter a search term to find products.</p>
      )}

      {q && (
        <ProductListingWithFilters
          products={results}
          basePath="/search"
          emptyMessage="No products matched your search."
        />
      )}
    </main>
  );
}
