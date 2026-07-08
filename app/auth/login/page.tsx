"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter your email and password.");
      return;
    }

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (authError || !data.user) {
      setError(authError?.message ?? "Invalid credentials.");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("name,email,phone,address")
      .eq("id", data.user.id)
      .maybeSingle();

    login(profile ?? { name: "", email: data.user.email ?? email.trim(), phone: "", address: "" });
    router.push("/");
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="[font:var(--t-headline-default-bold)]">Login</h1>

      <p className="mt-4 rounded-md border border-[var(--border-default)] bg-[var(--bg-default)] p-3 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
        Test account:{" "}
        <strong className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">jane.doe@example.com</strong> /{" "}
        <strong className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">1234567</strong> — signs in with a
        pre-filled profile and order history.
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
        <div>
          <label className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-default)]">Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>

        {error && <p className="[font:var(--t-body-default-regular)] text-[var(--red-03)]">{error}</p>}

        <div className="flex items-center justify-between [font:var(--t-body-default-regular)]">
          <Link href="/auth/forgot-password" className="text-[var(--text-hint)] hover:text-[var(--color-primary)]">
            Forgot password?
          </Link>
          <Link href="/auth/register" className="[font:var(--t-label-default-medium)] text-[var(--color-primary)] hover:underline">
            Create an account
          </Link>
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
        >
          Login
        </button>
      </form>
    </main>
  );
}
