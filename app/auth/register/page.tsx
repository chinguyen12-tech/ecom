"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { name: name.trim() } },
    });
    if (authError || !data.user) {
      setError(authError?.message ?? "Could not create account.");
      return;
    }

    if (!data.session) {
      // The Supabase project has "Confirm email" turned on, so signUp
      // creates the user but not a session — there's nothing to log into
      // yet. Send them to confirm instead of pretending they're logged in.
      setError(
        "Account created — check your email to confirm it before logging in. (To skip this step for testing, turn off \"Confirm email\" in Supabase Auth settings.)"
      );
      return;
    }

    login({ name: name.trim(), email: email.trim(), phone: "", address: "" });
    router.push("/");
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="[font:var(--t-headline-default-bold)]">Register</h1>
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-default)]">Full Name</label>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Jane Doe"
            className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>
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
        <div>
          <label className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-default)]">Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="••••••••"
            className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>

        {error && <p className="[font:var(--t-body-default-regular)] text-[var(--red-03)]">{error}</p>}

        <p className="[font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          Already have an account?{" "}
          <Link href="/auth/login" className="[font:var(--t-label-default-medium)] text-[var(--color-primary)] hover:underline">
            Login
          </Link>
        </p>

        <button
          type="submit"
          className="w-full rounded-md bg-[var(--color-primary)] py-3 [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
        >
          Create Account
        </button>
      </form>
    </main>
  );
}
