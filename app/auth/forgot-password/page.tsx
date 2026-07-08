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
        <h1 className="[font:var(--t-headline-default-bold)]">Check your email</h1>
        <p className="mt-4 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          If an account exists for <strong className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">{email}</strong>,
          we&apos;ve sent instructions to reset your password.
        </p>
        <Link
          href="/auth/login"
          className="mt-6 inline-block rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
        >
          Back to Login
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="[font:var(--t-headline-default-bold)]">Forgot Password</h1>
      <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
        Enter the email address on your account and we&apos;ll send you a link to reset your
        password.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-default)]">Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>

        {error && <p className="[font:var(--t-body-default-regular)] text-[var(--red-03)]">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
        >
          Send Reset Link
        </button>

        <p className="text-center [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          Remembered your password?{" "}
          <Link href="/auth/login" className="[font:var(--t-label-default-medium)] text-[var(--color-primary)] hover:underline">
            Back to Login
          </Link>
        </p>
      </form>
    </main>
  );
}
