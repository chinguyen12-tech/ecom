import ProductListingWithFilters from "@/components/product/ProductListingWithFilters";
import { products } from "@/lib/mockData";

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Product Listing</h1>
      <ProductListingWithFilters products={products} basePath="/products" />
    </main>
  );
}
