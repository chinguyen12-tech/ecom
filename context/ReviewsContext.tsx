"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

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
  addReview: (input: {
    productId: string;
    authorName: string;
    rating: number;
    comment: string;
  }) => Review;
}

const ReviewsContext = createContext<ReviewsContextValue | undefined>(undefined);

// Seed data stands in for a real reviews API, so the Product Detail page has
// something to render before anyone submits a real review.
const initialReviews: Review[] = [
  {
    id: "r1",
    productId: "1",
    authorName: "Alex P.",
    rating: 5,
    comment: "Great quality and true to size.",
    createdAt: "2026-05-12",
  },
  {
    id: "r2",
    productId: "1",
    authorName: "Jamie R.",
    rating: 3.5,
    comment: "Comfortable, but the color is slightly different than pictured.",
    createdAt: "2026-04-28",
  },
];

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const nextReviewNumberRef = useRef(initialReviews.length);

  const getReviewsForProduct = useCallback(
    (productId: string) => reviews.filter((review) => review.productId === productId),
    [reviews]
  );

  // Single source of truth for a product's rating/count — used by both the
  // product card and the product detail page, so the two can never disagree.
  // A product with no submitted reviews yet correctly reads as 0/0 rather
  // than falling back to a stale mock number.
  const getRatingSummary = useCallback(
    (productId: string): RatingSummary => {
      const productReviews = reviews.filter((review) => review.productId === productId);
      const reviewCount = productReviews.length;
      const rating =
        reviewCount > 0
          ? productReviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount
          : 0;
      return { rating, reviewCount };
    },
    [reviews]
  );

  const addReview = useCallback<ReviewsContextValue["addReview"]>((input) => {
    nextReviewNumberRef.current += 1;

    const created: Review = {
      id: `r${nextReviewNumberRef.current}`,
      createdAt: new Date().toISOString().slice(0, 10),
      ...input,
    };

    setReviews((prev) => [created, ...prev]);
    return created;
  }, []);

  const value = useMemo(
    () => ({ getReviewsForProduct, getRatingSummary, addReview }),
    [getReviewsForProduct, getRatingSummary, addReview]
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
