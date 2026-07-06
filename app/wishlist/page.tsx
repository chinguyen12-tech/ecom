"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { useWishlist } from "@/context/WishlistContext";
import { getProductById } from "@/lib/mockData";

export default function WishlistPage() {
  const { items } = useWishlist();

  const wishlistedProducts = items
    .map((item) => getProductById(item.id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  if (wishlistedProducts.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
        <Heart size={48} className="text-gray-300" />
        <h1 className="mt-4 text-2xl font-semibold">Your wishlist is empty!</h1>
        <p className="mt-2 text-sm text-gray-500">
          Tap the heart icon on any product to save it here.
        </p>
        <Link href="/products" className="mt-6 rounded-md bg-black px-6 py-3 text-sm text-white">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Wishlist</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {wishlistedProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
