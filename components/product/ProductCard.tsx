"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import Rating from "./Rating";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { useReviews } from "@/context/ReviewsContext";
import { formatVND } from "@/lib/format";
import type { Product } from "@/lib/mockData";

// Derived from Product (not a hand-duplicated interface) so this component's
// contract can never silently drift from the data shape it's fed from —
// renaming or retyping a field in Product surfaces here as a type error
// instead of a subtle runtime mismatch. Rating/reviewCount are intentionally
// excluded: the card computes those itself from actual submitted reviews (see
// below) so it can never disagree with the product detail page's numbers.
export type ProductCardProps = Pick<
  Product,
  "id" | "name" | "price" | "originalPrice" | "imageUrl" | "badge" | "inStock"
>;

const badgeStyles: Record<NonNullable<ProductCardProps["badge"]>, string> = {
  sale: "bg-red-500 text-white",
  new: "bg-black text-white",
};

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  imageUrl,
  badge,
  inStock = true,
}: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const { isLoggedIn, requestAuth } = useAuth();
  const { getRatingSummary } = useReviews();
  const wishlisted = isWishlisted(id);
  const { rating, reviewCount } = getRatingSummary(id);

  const discountPercent =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : undefined;

  function handleAddToCart() {
    if (!isLoggedIn) {
      requestAuth({ type: "cart", item: { id, name, price, imageUrl } });
      return;
    }
    addItem({ id, name, price, imageUrl });
    openCart();
  }

  function handleToggleWishlist() {
    if (!isLoggedIn) {
      requestAuth({ type: "wishlist", item: { id, name, price, imageUrl } });
      return;
    }
    toggleItem({ id, name, price, imageUrl });
  }

  return (
    <div className="group relative rounded-lg border border-gray-200 p-3">
      {badge && (
        <span
          className={`absolute left-5 top-5 z-10 rounded px-2 py-1 text-xs font-semibold uppercase ${badgeStyles[badge]}`}
        >
          {badge}
        </span>
      )}

      <button
        type="button"
        onClick={handleToggleWishlist}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={wishlisted}
        className="absolute right-5 top-5 z-10 rounded-full bg-white/90 p-1.5 text-gray-500 shadow-sm hover:text-red-500"
      >
        <Heart size={16} className={wishlisted ? "fill-current text-red-500" : ""} />
      </button>

      <Link href={`/products/${id}`} className="block">
        <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-md bg-gray-100">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-900">{name}</h3>
      </Link>

      <div className="mt-1">
        <Rating value={rating} reviewCount={reviewCount} />
      </div>

      <div className="mt-1 flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-900">{formatVND(price)}</span>
        {originalPrice !== undefined && (
          <span className="text-xs text-gray-400 line-through">{formatVND(originalPrice)}</span>
        )}
        {discountPercent !== undefined && (
          <span className="text-xs font-medium text-red-500">-{discountPercent}%</span>
        )}
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!inStock}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        <ShoppingCart size={16} />
        {inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}
