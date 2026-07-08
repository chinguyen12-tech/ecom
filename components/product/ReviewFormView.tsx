"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrderContext";
import { useReviews } from "@/context/ReviewsContext";
import { createClient } from "@/lib/supabase/client";

export interface ReviewFormViewProps {
  productId: string;
  productName: string;
}

export default function ReviewFormView({ productId, productName }: ReviewFormViewProps) {
  const { isLoggedIn, user, login } = useAuth();
  const { hasPurchased } = useOrders();
  const { addReview } = useReviews();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleLoginSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setLoginError("Enter your email and password.");
      return;
    }

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (authError || !data.user) {
      setLoginError(authError?.message ?? "Invalid credentials.");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("name,email,phone,address")
      .eq("id", data.user.id)
      .maybeSingle();

    // Signing in without leaving this page is the point — the user came here
    // via a direct link, so returning them here is the default, not a redirect.
    login(profile ?? { name: "", email: data.user.email ?? email.trim(), phone: "", address: "" });
  }

  function handleReviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating === 0 || !comment.trim() || !user) return;

    addReview({ productId, authorName: user.name, rating, comment: comment.trim() });
    setSubmitted(true);
  }

  if (!isLoggedIn) {
    return (
      <main className="mx-auto max-w-md px-4 py-10">
        <h1 className="[font:var(--t-headline-default-bold)]">Write a review</h1>
        <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          Sign in to write a review for {productName}.
        </p>
        <form onSubmit={handleLoginSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
          <div>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
          {loginError && <p className="[font:var(--t-body-default-regular)] text-[var(--red-03)]">{loginError}</p>}
          <button
            type="submit"
            className="w-full rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
          >
            Sign in
          </button>
        </form>
      </main>
    );
  }

  if (!hasPurchased(productId)) {
    return (
      <main className="mx-auto max-w-md px-4 py-10 text-center">
        <h1 className="[font:var(--t-headline-default-bold)]">Write a review</h1>
        <p className="mt-4 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          {`You haven't purchased ${productName} yet, so you can't leave a review.`}
        </p>
        <Link
          href={`/products/${productId}`}
          className="mt-6 inline-block rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white"
        >
          Shop this item
        </Link>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="[font:var(--t-headline-default-bold)]">Thanks for your review!</h1>
        <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">{`Your review for ${productName} has been posted.`}</p>
        <Link
          href={`/products/${productId}`}
          className="mt-6 inline-block rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white"
        >
          Back to product
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="[font:var(--t-headline-default-bold)]">Write a review</h1>
      <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">Share your thoughts on {productName}.</p>

      <form onSubmit={handleReviewSubmit} className="mt-6 space-y-4">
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
                  size={26}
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
            rows={4}
            className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={rating === 0 || !comment.trim()}
          className="w-full rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:bg-[var(--bg-disable)]"
        >
          Submit Review
        </button>
      </form>
    </main>
  );
}
