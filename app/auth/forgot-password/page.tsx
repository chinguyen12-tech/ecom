"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="mx-auto max-w-md px-4 py-10 text-center">
        <h1 className="text-2xl font-semibold">Check your email</h1>
        <p className="mt-4 text-sm text-gray-500">
          If an account exists for <strong className="font-medium text-gray-900">{email}</strong>,
          we&apos;ve sent instructions to reset your password.
        </p>
        <Link
          href="/auth/login"
          className="mt-6 inline-block rounded-md bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Back to Login
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-semibold">Forgot Password</h1>
      <p className="mt-2 text-sm text-gray-500">
        Enter the email address on your account and we&apos;ll send you a link to reset your
        password.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-md bg-black py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Send Reset Link
        </button>

        <p className="text-center text-sm text-gray-500">
          Remembered your password?{" "}
          <Link href="/auth/login" className="font-medium text-black hover:underline">
            Back to Login
          </Link>
        </p>
      </form>
    </main>
  );
}
