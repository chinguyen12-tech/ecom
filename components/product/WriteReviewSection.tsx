"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrderContext";
import { useReviews } from "@/context/ReviewsContext";

export interface WriteReviewSectionProps {
  productId: string;
  productName: string;
  productHref?: string;
}

export default function WriteReviewSection({
  productId,
  productName,
  productHref,
}: WriteReviewSectionProps) {
  const { isLoggedIn, user, requestAuth } = useAuth();
  const { hasPurchased } = useOrders();
  const { addReview } = useReviews();

  const [showGateMessage, setShowGateMessage] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const eligible = isLoggedIn && hasPurchased(productId);

  function handleClick() {
    if (!isLoggedIn) {
      requestAuth({ type: "review", productId, productName });
      return;
    }
    if (!eligible) {
      setShowGateMessage((prev) => !prev);
      return;
    }
    setShowForm((prev) => !prev);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating === 0 || !comment.trim() || !user) return;

    addReview({ productId, authorName: user.name, rating, comment: comment.trim() });
    setSubmitted(true);
    setShowForm(false);
    setRating(0);
    setComment("");
  }

  if (submitted) {
    return (
      <p className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-700">
        Thanks — your review has been posted.
      </p>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        Write a Review
      </button>

      {showGateMessage && (
        <p className="mt-3 text-sm text-gray-500">
          Only customers who&apos;ve purchased this item can leave a review.{" "}
          <Link
            href={productHref ?? `/products/${productId}`}
            className="font-medium text-black underline"
          >
            Shop this item
          </Link>
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 space-y-3 rounded-md border border-gray-200 p-4"
        >
          <div>
            <p className="mb-1 text-xs font-medium text-gray-500">Your rating</p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  aria-label={`Rate ${star} out of 5`}
                >
                  <Star
                    size={22}
                    className={
                      (hoverRating || rating) >= star
                        ? "fill-current text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Share your thoughts about this product"
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={rating === 0 || !comment.trim()}
            className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Submit Review
          </button>
        </form>
      )}
    </div>
  );
}
