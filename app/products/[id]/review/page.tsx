"use client";

import { use, useState, type FormEvent } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrderContext";
import { useReviews } from "@/context/ReviewsContext";
import { getProductById } from "@/lib/mockData";
import { attemptLogin } from "@/lib/auth";

interface ReviewPageProps {
  params: Promise<{ id: string }>;
}

export default function ReviewPage({ params }: ReviewPageProps) {
  const { id } = use(params);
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

  const product = getProductById(id);

  if (!product) {
    return (
      <main className="mx-auto max-w-md px-4 py-16 text-center">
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

  function handleLoginSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setLoginError("Enter your email and password.");
      return;
    }
    const result = attemptLogin(email, password);
    if (!result.ok) {
      setLoginError(result.error);
      return;
    }
    // Signing in without leaving this page is the point — the user came here
    // via a direct link, so returning them here is the default, not a redirect.
    login({ ...result.profile, email: email.trim() });
  }

  function handleReviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating === 0 || !comment.trim() || !user) return;

    addReview({ productId: product!.id, authorName: user.name, rating, comment: comment.trim() });
    setSubmitted(true);
  }

  if (!isLoggedIn) {
    return (
      <main className="mx-auto max-w-md px-4 py-10">
        <h1 className="text-2xl font-semibold">Write a review</h1>
        <p className="mt-2 text-sm text-gray-500">
          Sign in to write a review for {product.name}.
        </p>
        <form onSubmit={handleLoginSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
          <div>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
          {loginError && <p className="text-sm text-red-500">{loginError}</p>}
          <button
            type="submit"
            className="w-full rounded-md bg-black py-3 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Sign in
          </button>
        </form>
      </main>
    );
  }

  if (!hasPurchased(product.id)) {
    return (
      <main className="mx-auto max-w-md px-4 py-10 text-center">
        <h1 className="text-2xl font-semibold">Write a review</h1>
        <p className="mt-4 text-sm text-gray-500">
          {`You haven't purchased ${product.name} yet, so you can't leave a review.`}
        </p>
        <Link
          href={`/products/${product.id}`}
          className="mt-6 inline-block rounded-md bg-black px-6 py-3 text-sm text-white"
        >
          Shop this item
        </Link>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Thanks for your review!</h1>
        <p className="mt-2 text-sm text-gray-500">{`Your review for ${product.name} has been posted.`}</p>
        <Link
          href={`/products/${product.id}`}
          className="mt-6 inline-block rounded-md bg-black px-6 py-3 text-sm text-white"
        >
          Back to product
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-semibold">Write a review</h1>
      <p className="mt-2 text-sm text-gray-500">Share your thoughts on {product.name}.</p>

      <form onSubmit={handleReviewSubmit} className="mt-6 space-y-4">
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
                  size={26}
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
            rows={4}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={rating === 0 || !comment.trim()}
          className="w-full rounded-md bg-black py-3 text-sm font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Submit Review
        </button>
      </form>
    </main>
  );
}
