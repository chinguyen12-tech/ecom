"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import Rating from "./Rating";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { formatVND } from "@/lib/format";
import type { Product } from "@/lib/data/products";

// Derived from Product (not a hand-duplicated interface) so this component's
// contract can never silently drift from the data shape it's fed from —
// renaming or retyping a field in Product surfaces here as a type error
// instead of a subtle runtime mismatch. rating/reviewCount come straight
// from the caller's already-fetched Product (joined live from the
// products_with_ratings view), so every card and the detail page always
// agree without the card needing to fetch anything itself.
export type ProductCardProps = Pick<
  Product,
  "id" | "name" | "price" | "originalPrice" | "imageUrl" | "badge" | "inStock" | "rating" | "reviewCount"
>;

const badgeStyles: Record<NonNullable<ProductCardProps["badge"]>, string> = {
  sale: "bg-[var(--red-03)] text-white",
  new: "bg-[var(--color-primary)] text-white",
};

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  imageUrl,
  badge,
  inStock = true,
  rating,
  reviewCount,
}: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const { isLoggedIn, requestAuth } = useAuth();
  const wishlisted = isWishlisted(id);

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
    <div className="group relative overflow-hidden rounded-2xl bg-[var(--bg-surface)] shadow-[var(--shadow-light)]">
      {badge && (
        <span
          className={`absolute left-3 top-3 z-10 rounded px-2 py-1 [font:var(--t-action-xxs-bold)] uppercase ${badgeStyles[badge]}`}
        >
          {badge}
        </span>
      )}

      <button
        type="button"
        onClick={handleToggleWishlist}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={wishlisted}
        className="absolute right-3 top-3 z-10 rounded-full bg-[var(--bg-surface)]/90 p-1.5 text-[var(--text-hint)] shadow-sm hover:text-[var(--red-03)]"
      >
        <Heart size={16} className={wishlisted ? "fill-current text-[var(--red-03)]" : ""} />
      </button>

      <Link href={`/products/${id}`} className="block">
        <div className="relative aspect-square w-full overflow-hidden bg-[var(--black-03)]">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </div>
        <div className="p-3 pb-0">
          <h3 className="[font:var(--t-header-default-bold)] text-[var(--text-default)]">{name}</h3>

          <div className="mt-1">
            <Rating value={rating} reviewCount={reviewCount} />
          </div>

          <div className="mt-1 flex items-center gap-2">
            <span className="[font:var(--t-action-s-bold)] text-[var(--text-default)]">{formatVND(price)}</span>
            {originalPrice !== undefined && (
              <span className="[font:var(--t-description-default-regular)] text-[var(--text-hint)] line-through">
                {formatVND(originalPrice)}
              </span>
            )}
            {discountPercent !== undefined && (
              <span className="[font:var(--t-label-s-medium)] text-[var(--red-03)]">-{discountPercent}%</span>
            )}
          </div>
        </div>
      </Link>

      <div className="p-3">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!inStock}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] py-2 [font:var(--t-action-s-bold)] text-white hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:bg-[var(--bg-disable)]"
        >
          <ShoppingCart size={16} />
          {inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}
