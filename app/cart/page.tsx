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
        <ShoppingBag size={48} className="text-gray-300" />
        <h1 className="mt-4 text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-gray-500">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link href="/products" className="mt-6 rounded-md bg-black px-6 py-3 text-sm text-white">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Shopping Cart</h1>
      <div className="flex flex-col gap-8 lg:flex-row">
        <ul className="flex-1 divide-y divide-gray-200">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 py-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-gray-100">
                {item.imageUrl && (
                  <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="text-gray-400 hover:text-black"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-md border border-gray-200">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="p-2 text-gray-600 hover:text-black"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-[1.5rem] text-center text-sm">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="p-2 text-gray-600 hover:text-black"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-medium">{formatVND(item.price * item.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="w-full shrink-0 rounded-lg border border-gray-200 p-6 lg:w-80">
          <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span>{formatVND(subtotal)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4 text-base font-semibold">
            <span>Total</span>
            <span>{formatVND(subtotal)}</span>
          </div>
          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-md bg-black py-3 text-center text-sm font-semibold text-white hover:bg-gray-800"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </main>
  );
}
