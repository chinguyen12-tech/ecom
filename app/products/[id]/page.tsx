import Link from "next/link";
import { getProductById } from "@/lib/data/products";
import ProductDetailView from "@/components/product/ProductDetailView";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="[font:var(--t-headline-default-bold)]">Product not found</h1>
        <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">We couldn&apos;t find that product.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  return <ProductDetailView product={product} />;
}
