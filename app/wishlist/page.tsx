"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import ProductCard, { type ProductCardProps } from "@/components/product/ProductCard";
import { useWishlist } from "@/context/WishlistContext";
import { createClient } from "@/lib/supabase/client";

interface ProductRow {
  id: string;
  name: string;
  price: number;
  original_price: number | null;
  image_url: string;
  badge: ProductCardProps["badge"] | null;
  in_stock: boolean;
  rating: number;
  review_count: number;
}

export default function WishlistPage() {
  const { items } = useWishlist();
  const [products, setProducts] = useState<ProductCardProps[]>([]);

  useEffect(() => {
    async function hydrate() {
      if (items.length === 0) {
        setProducts([]);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("products_with_ratings")
        .select("id,name,price,original_price,image_url,badge,in_stock,rating,review_count")
        .in("id", items.map((item) => item.id));
      setProducts(
        (data as ProductRow[] | null ?? []).map((row) => ({
          id: row.id,
          name: row.name,
          price: row.price,
          originalPrice: row.original_price ?? undefined,
          imageUrl: row.image_url,
          badge: row.badge ?? undefined,
          inStock: row.in_stock,
          rating: row.rating,
          reviewCount: row.review_count,
        }))
      );
    }
    hydrate();
  }, [items]);

  if (products.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
        <Heart size={48} className="text-[var(--text-disable)]" />
        <h1 className="mt-4 [font:var(--t-headline-default-bold)]">Your wishlist is empty!</h1>
        <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          Tap the heart icon on any product to save it here.
        </p>
        <Link href="/products" className="mt-6 rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 [font:var(--t-headline-default-bold)]">Wishlist</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
