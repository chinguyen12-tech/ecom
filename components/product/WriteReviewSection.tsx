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
      <p className="rounded-md border border-[var(--green-07)] bg-[var(--green-09)] p-4 [font:var(--t-body-default-regular)] text-[var(--green-03)]">
        Thanks — your review has been posted.
      </p>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        className="rounded-md border border-[var(--border-default)] px-4 py-2 [font:var(--t-action-s-bold)] text-[var(--text-default)] hover:bg-[var(--bg-pressed)]"
      >
        Write a Review
      </button>

      {showGateMessage && (
        <p className="mt-3 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          Only customers who&apos;ve purchased this item can leave a review.{" "}
          <Link
            href={productHref ?? `/products/${productId}`}
            className="text-[var(--color-primary)] underline"
          >
            Shop this item
          </Link>
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 space-y-3 rounded-md border border-[var(--border-default)] p-4"
        >
          <div>
            <p className="mb-1 [font:var(--t-label-xs-medium)] text-[var(--text-hint)]">Your rating</p>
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
                        ? "fill-current text-[var(--color-primary)]"
                        : "text-[var(--text-disable)]"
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
              className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={rating === 0 || !comment.trim()}
            className="rounded-md bg-[var(--color-primary)] px-4 py-2 [font:var(--t-action-s-bold)] text-white hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:bg-[var(--bg-disable)]"
          >
            Submit Review
          </button>
        </form>
      )}
    </div>
  );
}
