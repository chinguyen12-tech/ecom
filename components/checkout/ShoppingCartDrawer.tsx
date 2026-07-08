"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatVND } from "@/lib/format";

export interface ShoppingCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShoppingCartDrawer({ isOpen, onClose }: ShoppingCartDrawerProps) {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[var(--bg-surface)] shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-default)] px-6 py-4">
          <h2 className="[font:var(--t-header-m-bold)]">Your Cart ({items.length})</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="text-[var(--text-hint)] hover:text-[var(--color-primary)]"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-[var(--text-hint)]">
              <ShoppingBag size={40} className="text-[var(--text-disable)]" />
              <p className="[font:var(--t-body-default-regular)]">Your cart is empty.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 border-b border-[var(--border-default)] pb-4">
                  <div className="h-20 w-20 shrink-0 rounded-md bg-[var(--black-03)]" />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <p className="[font:var(--t-header-default-bold)]">{item.name}</p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[var(--text-hint)] hover:text-[var(--color-primary)]"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-md border border-[var(--border-default)]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--color-primary)]"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="min-w-[1.5rem] text-center [font:var(--t-label-default-medium)]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--color-primary)]"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="[font:var(--t-action-s-bold)]">
                        {formatVND(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[var(--border-default)] px-6 py-4">
            <div className="mb-4 flex items-center justify-between [font:var(--t-label-default-medium)]">
              <span>Subtotal</span>
              <span>{formatVND(subtotal)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={onClose}
              className="block w-full rounded-md bg-[var(--color-primary)] py-3 text-center [font:var(--t-action-default-bold)] text-white hover:bg-[var(--color-primary-hover)]"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
