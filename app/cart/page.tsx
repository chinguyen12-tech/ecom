"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatVND } from "@/lib/format";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
        <ShoppingBag size={48} className="text-[var(--text-disable)]" />
        <h1 className="mt-4 [font:var(--t-headline-default-bold)]">Your cart is empty</h1>
        <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link href="/products" className="mt-6 rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 [font:var(--t-headline-default-bold)]">Shopping Cart</h1>
      <div className="flex flex-col gap-8 lg:flex-row">
        <ul className="flex-1 divide-y divide-[var(--border-default)]">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 py-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-[var(--black-03)]">
                {item.imageUrl && (
                  <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <p className="[font:var(--t-header-default-bold)] text-[var(--text-default)]">{item.name}</p>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="text-[var(--text-hint)] hover:text-[var(--color-primary)]"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-md border border-[var(--border-default)]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="p-2 text-[var(--text-secondary)] hover:text-[var(--color-primary)]"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-[1.5rem] text-center [font:var(--t-label-default-medium)]">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="p-2 text-[var(--text-secondary)] hover:text-[var(--color-primary)]"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="[font:var(--t-action-s-bold)]">{formatVND(item.price * item.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="w-full shrink-0 rounded-lg border border-[var(--border-default)] p-6 lg:w-80">
          <h2 className="mb-4 [font:var(--t-header-m-bold)]">Order Summary</h2>
          <div className="flex items-center justify-between [font:var(--t-body-default-regular)] text-[var(--text-secondary)]">
            <span>Subtotal</span>
            <span>{formatVND(subtotal)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between [font:var(--t-body-default-regular)] text-[var(--text-secondary)]">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[var(--border-default)] pt-4 [font:var(--t-headline-default-bold)]">
            <span>Total</span>
            <span>{formatVND(subtotal)}</span>
          </div>
          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-md bg-[var(--color-primary)] py-3 text-center [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </main>
  );
}
