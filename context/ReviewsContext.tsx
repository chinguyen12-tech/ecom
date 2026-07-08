"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { fetchReviewsForProduct, submitReview } from "@/lib/actions/reviews";

export interface Review {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface RatingSummary {
  rating: number;
  reviewCount: number;
}

interface ReviewsContextValue {
  getReviewsForProduct: (productId: string) => Review[];
  getRatingSummary: (productId: string) => RatingSummary;
  ensureReviewsLoaded: (productId: string) => void;
  addReview: (input: {
    productId: string;
    authorName: string;
    rating: number;
    comment: string;
  }) => Promise<Review>;
}

const ReviewsContext = createContext<ReviewsContextValue | undefined>(undefined);

interface ReviewRow {
  id: string;
  product_id: string;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

function mapReviewRow(row: ReviewRow): Review {
  return {
    id: row.id,
    productId: row.product_id,
    authorName: row.author_name,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at.slice(0, 10),
  };
}

// Reviews are public/global data, not per-user, so unlike Cart/Wishlist/Orders
// this doesn't hydrate everything up front — it fetches per-product on
// demand and caches the result. Fetching is only ever kicked off from
// `ensureReviewsLoaded`, which callers must invoke from their own
// useEffect (never from render) — React doesn't allow triggering another
// component's state update synchronously during render. `getReviewsForProduct`/
// `getRatingSummary` stay pure synchronous cache reads so they're still safe
// to call directly in render. A product not yet fetched reads as
// {rating: 0, reviewCount: 0} / [] for one render, then self-corrects.
export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [reviewsByProduct, setReviewsByProduct] = useState<Record<string, Review[]>>({});
  const fetchingRef = useRef<Set<string>>(new Set());

  const ensureReviewsLoaded = useCallback((productId: string) => {
    if (fetchingRef.current.has(productId)) return;
    fetchingRef.current.add(productId);
    fetchReviewsForProduct(productId).then((rows) => {
      fetchingRef.current.delete(productId);
      setReviewsByProduct((prev) => ({
        ...prev,
        [productId]: (rows as ReviewRow[]).map(mapReviewRow),
      }));
    });
  }, []);

  const getReviewsForProduct = useCallback(
    (productId: string) => reviewsByProduct[productId] ?? [],
    [reviewsByProduct]
  );

  // Single source of truth for a product's rating/count — used by both the
  // product card and the product detail page, so the two can never disagree.
  // A product with no submitted (or not-yet-fetched) reviews reads as 0/0.
  const getRatingSummary = useCallback(
    (productId: string): RatingSummary => {
      const productReviews = getReviewsForProduct(productId);
      const reviewCount = productReviews.length;
      const rating =
        reviewCount > 0
          ? productReviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount
          : 0;
      return { rating, reviewCount };
    },
    [getReviewsForProduct]
  );

  const addReview = useCallback<ReviewsContextValue["addReview"]>(async (input) => {
    const optimistic: Review = {
      id: `pending-${Date.now()}`,
      productId: input.productId,
      authorName: input.authorName,
      rating: input.rating,
      comment: input.comment,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setReviewsByProduct((prev) => ({
      ...prev,
      [input.productId]: [optimistic, ...(prev[input.productId] ?? [])],
    }));

    try {
      const created = await submitReview({
        productId: input.productId,
        rating: input.rating,
        comment: input.comment,
      });
      setReviewsByProduct((prev) => ({
        ...prev,
        [input.productId]: (prev[input.productId] ?? []).map((review) =>
          review.id === optimistic.id ? created : review
        ),
      }));
      return created;
    } catch (error) {
      setReviewsByProduct((prev) => ({
        ...prev,
        [input.productId]: (prev[input.productId] ?? []).filter(
          (review) => review.id !== optimistic.id
        ),
      }));
      throw error;
    }
  }, []);

  const value = useMemo(
    () => ({ getReviewsForProduct, getRatingSummary, ensureReviewsLoaded, addReview }),
    [getReviewsForProduct, getRatingSummary, ensureReviewsLoaded, addReview]
  );

  return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>;
}

export function useReviews() {
  const context = useContext(ReviewsContext);
  if (!context) {
    throw new Error("useReviews must be used within a ReviewsProvider");
  }
  return context;
}
