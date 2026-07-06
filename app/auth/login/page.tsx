"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { attemptLogin } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter your email and password.");
      return;
    }

    const result = attemptLogin(email, password);
    if (!result.ok) {
      setError(result.error ?? "Invalid credentials.");
      return;
    }

    login({ ...result.profile, email: email.trim() });
    router.push("/");
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-semibold">Login</h1>

      <p className="mt-4 rounded-md border border-gray-200 bg-gray-50 p-3 text-xs text-gray-500">
        Test account:{" "}
        <strong className="font-medium text-gray-700">jane.doe@example.com</strong> /{" "}
        <strong className="font-medium text-gray-700">1234567</strong> — signs in with a
        pre-filled profile and order history.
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
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex items-center justify-between text-sm">
          <Link href="/auth/forgot-password" className="text-gray-500 hover:text-black">
            Forgot password?
          </Link>
          <Link href="/auth/register" className="font-medium text-black hover:underline">
            Create an account
          </Link>
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-black py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Login
        </button>
      </form>
    </main>
  );
}
