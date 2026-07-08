"use client";

import { useState, type FormEvent } from "react";

export default function HomeNewsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  }

  if (subscribed) {
    return (
      <p className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">
        Thanks for subscribing!
      </p>
    );
  }

  return (
    <form onSubmit={handleSubscribe} className="flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        className="flex-1 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white hover:bg-[var(--color-primary-hover)]"
      >
        Subscribe
      </button>
    </form>
  );
}
