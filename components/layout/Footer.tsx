"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Globe, Mail, MessageCircle, Share2 } from "lucide-react";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Shop: [
    { label: "All Products", href: "/products" },
    { label: "New Arrivals", href: "/category/new-arrivals" },
    { label: "Sale", href: "/category/sale" },
  ],
  "Customer Service": [
    { label: "Contact Us", href: "/contact" },
    { label: "My Orders", href: "/profile/orders" },
    { label: "Returns & Exchanges", href: "/exchange-refund" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
  ],
};

const paymentMethods = ["Visa", "Mastercard", "Amex", "PayPal"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="border-t border-[var(--border-default)] bg-[var(--bg-surface)] text-sm text-[var(--text-secondary)]">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-3 [font:var(--t-header-xs-semibold)] uppercase tracking-[0.05em] text-[var(--text-hint)]">
                {heading}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-[var(--color-primary)]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-3 [font:var(--t-header-xs-semibold)] uppercase tracking-[0.05em] text-[var(--text-hint)]">
              Newsletter
            </h3>
            <p className="mb-3 text-[var(--text-hint)]">Get 10% off your first order.</p>
            {subscribed ? (
              <p className="[font:var(--t-label-default-medium)] text-[var(--color-primary)]">Thanks for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-hint)]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email"
                    className="w-full rounded-md border border-[var(--border-default)] py-2 pl-9 pr-3 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-[var(--color-primary)] px-4 py-2 [font:var(--t-action-s-bold)] text-white hover:bg-[var(--color-primary-hover)]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-[var(--border-default)] pt-6 sm:flex-row">
          <div className="flex items-center gap-4 text-[var(--text-hint)]">
            <a href="https://facebook.com" aria-label="Facebook" className="hover:text-[var(--color-primary)]">
              <Globe size={18} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="hover:text-[var(--color-primary)]">
              <Share2 size={18} />
            </a>
            <a href="https://twitter.com" aria-label="Twitter" className="hover:text-[var(--color-primary)]">
              <MessageCircle size={18} />
            </a>
          </div>

          <div className="flex items-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded border border-[var(--border-default)] bg-[var(--bg-surface)] px-2 py-1 [font:var(--t-label-s-medium)] text-[var(--text-hint)]"
              >
                {method}
              </span>
            ))}
          </div>

          <p className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">
            © {new Date().getFullYear()} ShopNow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
