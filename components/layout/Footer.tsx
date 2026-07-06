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
    <footer className="border-t border-gray-200 bg-gray-50 text-sm text-gray-600">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                {heading}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-black">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Newsletter
            </h3>
            <p className="mb-3 text-gray-500">Get 10% off your first order.</p>
            {subscribed ? (
              <p className="text-sm font-medium text-black">Thanks for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email"
                    className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-black focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-gray-200 pt-6 sm:flex-row">
          <div className="flex items-center gap-4 text-gray-400">
            <a href="https://facebook.com" aria-label="Facebook" className="hover:text-black">
              <Globe size={18} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="hover:text-black">
              <Share2 size={18} />
            </a>
            <a href="https://twitter.com" aria-label="Twitter" className="hover:text-black">
              <MessageCircle size={18} />
            </a>
          </div>

          <div className="flex items-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-500"
              >
                {method}
              </span>
            ))}
          </div>

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} ShopNow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
