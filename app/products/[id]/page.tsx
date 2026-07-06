"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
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
import { getProductById } from "@/lib/mockData";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { addItem, openCart } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const { isLoggedIn, requestAuth } = useAuth();
  const { getReviewsForProduct, getRatingSummary } = useReviews();

  const product = getProductById(id);

  if (!product) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <p className="mt-2 text-sm text-gray-500">We couldn&apos;t find that product.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-md bg-black px-6 py-3 text-sm text-white"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const productReviews = getReviewsForProduct(product.id);
  // Same helper ProductCard uses, so this page's rating can never disagree
  // with the number shown on the card the visitor clicked in from.
  const { rating: averageRating, reviewCount } = getRatingSummary(product.id);
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : undefined;

  function handleAddToCart() {
    const item = {
      id: product!.id,
      name: product!.name,
      price: product!.price,
      imageUrl: product!.imageUrl,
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
      id: product!.id,
      name: product!.name,
      price: product!.price,
      imageUrl: product!.imageUrl,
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
      id: product!.id,
      name: product!.name,
      price: product!.price,
      imageUrl: product!.imageUrl,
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
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
          <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{product.name}</h1>

          <div className="mt-2">
            <Rating value={averageRating} reviewCount={reviewCount} />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold text-gray-900">
              {formatVND(product.price)}
            </span>
            {product.originalPrice !== undefined && (
              <span className="text-base text-gray-400 line-through">
                {formatVND(product.originalPrice)}
              </span>
            )}
            {discountPercent !== undefined && (
              <span className="text-sm font-medium text-red-500">-{discountPercent}%</span>
            )}
          </div>

          <p className="mt-4 text-sm text-gray-600">{product.description}</p>

          <p className="mt-4 text-sm">
            {product.inStock ? (
              <span className="font-medium text-green-600">In Stock</span>
            ) : (
              <span className="font-medium text-red-500">Out of Stock</span>
            )}
          </p>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-black py-3 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="flex-1 rounded-md border-2 border-black py-3 text-sm font-semibold text-black hover:bg-gray-100 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-300"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wishlisted}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-gray-300 text-gray-500 hover:text-red-500"
            >
              <Heart size={18} className={wishlisted ? "fill-current text-red-500" : ""} />
            </button>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-lg font-semibold">Reviews</h2>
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
