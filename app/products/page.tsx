import ProductListingWithFilters from "@/components/product/ProductListingWithFilters";
import { getProducts } from "@/lib/data/products";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 [font:var(--t-headline-default-bold)]">Product Listing</h1>
      <ProductListingWithFilters products={products} basePath="/products" />
    </main>
  );
}
