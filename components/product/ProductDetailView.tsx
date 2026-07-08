"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Rating from "@/components/product/Rating";
import ReviewCard from "@/components/product/ReviewCard";
import WriteReviewSection from "@/components/product/WriteReviewSection";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { useReviews } from "@/context/ReviewsContext";
import { formatVND } from "@/lib/format";
import type { Product } from "@/lib/data/products";

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function ProductDetailView({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem, openCart } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const { isLoggedIn, requestAuth } = useAuth();
  const { getReviewsForProduct, ensureReviewsLoaded } = useReviews();

  useEffect(() => {
    ensureReviewsLoaded(product.id);
  }, [product.id, ensureReviewsLoaded]);

  const wishlisted = isWishlisted(product.id);
  const productReviews = getReviewsForProduct(product.id);
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : undefined;

  function handleAddToCart() {
    const item = {
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    };
    if (!isLoggedIn) {
      requestAuth({ type: "cart", item });
      return;
    }
    addItem(item);
    openCart();
  }

  function handleBuyNow() {
    const item = {
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    };
    if (!isLoggedIn) {
      requestAuth({ type: "buyNow", item });
      return;
    }
    addItem(item);
    router.push("/checkout");
  }

  function handleToggleWishlist() {
    const item = {
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
    };
    if (!isLoggedIn) {
      requestAuth({ type: "wishlist", item });
      return;
    }
    toggleItem(item);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: capitalize(product.category), href: `/category/${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[var(--black-03)]">
          <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
        </div>

        <div>
          <h1 className="[font:var(--t-headline-l-bold)] text-[var(--text-default)]">{product.name}</h1>

          <div className="mt-2">
            <Rating value={product.rating} reviewCount={product.reviewCount} />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="[font:var(--t-headline-default-bold)] text-[var(--text-default)]">
              {formatVND(product.price)}
            </span>
            {product.originalPrice !== undefined && (
              <span className="[font:var(--t-description-default-regular)] text-[var(--text-hint)] line-through">
                {formatVND(product.originalPrice)}
              </span>
            )}
            {discountPercent !== undefined && (
              <span className="[font:var(--t-label-s-medium)] text-[var(--red-03)]">-{discountPercent}%</span>
            )}
          </div>

          <p className="mt-4 [font:var(--t-body-default-regular)] text-[var(--text-secondary)]">{product.description}</p>

          <p className="mt-4 [font:var(--t-label-default-medium)]">
            {product.inStock ? (
              <span className="text-[var(--green-03)]">In Stock</span>
            ) : (
              <span className="text-[var(--red-03)]">Out of Stock</span>
            )}
          </p>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:bg-[var(--bg-disable)]"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="flex-1 rounded-md border-2 border-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-[var(--color-primary)] hover:bg-[var(--bg-pressed)] disabled:cursor-not-allowed disabled:border-[var(--border-default)] disabled:text-[var(--text-disable)]"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wishlisted}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[var(--border-default)] text-[var(--text-hint)] hover:text-[var(--red-03)]"
            >
              <Heart size={18} className={wishlisted ? "fill-current text-[var(--red-03)]" : ""} />
            </button>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 [font:var(--t-headline-default-bold)]">Reviews</h2>
        <WriteReviewSection productId={product.id} productName={product.name} />

        {productReviews.length > 0 && (
          <div className="mt-6">
            {productReviews.map((review) => (
              <ReviewCard key={review.id} {...review} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
