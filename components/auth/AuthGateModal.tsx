"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { AlertTriangle, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { getProductById } from "@/lib/mockData";
import { attemptLogin } from "@/lib/auth";

function actionMessage(
  action: NonNullable<ReturnType<typeof useAuth>["pendingAction"]>
): string {
  switch (action.type) {
    case "cart":
      return `Sign in to add ${action.item.name} to your cart`;
    case "buyNow":
      return `Sign in to buy ${action.item.name} now`;
    case "wishlist":
      return `Sign in to save ${action.item.name} to your wishlist`;
    case "review":
      return `Sign in to write a review for ${action.productName}`;
  }
}

export default function AuthGateModal() {
  const router = useRouter();
  const { isAuthModalOpen, pendingAction, login, closeAuthModal } = useAuth();
  const { addItem, openCart } = useCart();
  const { toggleItem } = useWishlist();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [soldOutItemName, setSoldOutItemName] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  function reset() {
    setEmail("");
    setPassword("");
    setError(null);
    setSoldOutItemName(null);
  }

  function handleClose() {
    reset();
    closeAuthModal();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter your email and password.");
      return;
    }

    const result = attemptLogin(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    login({ ...result.profile, email: email.trim() });

    if (pendingAction?.type === "cart" || pendingAction?.type === "buyNow") {
      // Re-validate against current data rather than trusting the state captured
      // when the modal opened — the item may have sold out during login.
      const fresh = getProductById(pendingAction.item.id);
      if (fresh && !fresh.inStock) {
        toggleItem(pendingAction.item);
        setSoldOutItemName(pendingAction.item.name);
        return;
      }
      addItem(pendingAction.item);
      if (pendingAction.type === "buyNow") {
        router.push("/checkout");
      } else {
        openCart();
      }
    } else if (pendingAction?.type === "wishlist") {
      toggleItem(pendingAction.item);
    }
    // "review" pending actions need no replay: the modal simply closes, and the
    // page underneath re-renders with the now-logged-in eligibility state.

    reset();
    closeAuthModal();
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-xl">
        {soldOutItemName ? (
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <AlertTriangle size={24} />
            </div>
            <h2 className="mt-4 text-base font-semibold text-gray-900">
              {soldOutItemName} just sold out
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              While you were signing in, this item sold out. We&apos;ve saved it to your
              wishlist so you&apos;re first to know if it&apos;s restocked.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full rounded-md bg-black py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
            >
              Got it
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {pendingAction && pendingAction.type !== "review" && pendingAction.item.imageUrl && (
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-gray-100">
                    <Image
                      src={pendingAction.item.imageUrl}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <h2 className="text-sm font-semibold text-gray-900">
                  {pendingAction ? actionMessage(pendingAction) : "Sign in to continue"}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="shrink-0 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                />
              </div>
              <div>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Password"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
                />
              </div>
              {error && <p className="text-xs text-red-500">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-md bg-black py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Sign in
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
