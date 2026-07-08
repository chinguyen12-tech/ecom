"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="rounded-md border border-[var(--border-default)] bg-[var(--bg-default)] p-4 [font:var(--t-body-default-regular)] text-[var(--text-default)]">
        Thanks, {name.trim()}! We&apos;ve received your message and will reply to {email.trim()}{" "}
        within 1 business day.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-hint)]">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-hint)]">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-hint)]">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="rounded-md bg-[var(--color-primary)] px-6 py-2.5 [font:var(--t-action-s-bold)] text-white hover:bg-[var(--color-primary-hover)]"
      >
        Send Message
      </button>
    </form>
  );
}
