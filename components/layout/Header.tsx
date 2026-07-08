"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Heart, LogOut, ShoppingCart, User } from "lucide-react";
import MegaMenu from "./MegaMenu";
import SearchBar from "./SearchBar";
import ShoppingCartDrawer from "../checkout/ShoppingCartDrawer";
import { navigationCategories } from "@/lib/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const router = useRouter();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const { itemCount, isOpen: isCartOpen, openCart, closeCart } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isLoggedIn, user, logout } = useAuth();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLogout() {
    logout();
    setIsProfileMenuOpen(false);
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-default)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link
          href="/"
          className="shrink-0 [font:var(--t-headline-default-bold)] tracking-[-0.02em] text-[var(--color-primary)]"
        >
          ShopNow
        </Link>

        <MegaMenu categories={navigationCategories} />

        <div className="flex flex-1 items-center justify-end gap-4">
          <div className="w-28 min-w-0 sm:w-40 md:w-full md:max-w-xs lg:max-w-sm">
            <SearchBar />
          </div>

          <Link
            href="/wishlist"
            className="relative shrink-0 text-[var(--text-default)] hover:text-[var(--color-primary)]"
            aria-label="Open wishlist"
          >
            <Heart size={22} />
            {wishlistItems.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary)] [font:var(--t-action-xxs-bold)] text-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="relative shrink-0 text-[var(--text-default)] hover:text-[var(--color-primary)]"
            aria-label="Open cart"
            onClick={openCart}
          >
            <ShoppingCart size={24} />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary)] [font:var(--t-action-xxs-bold)] text-white">
                {itemCount}
              </span>
            )}
          </button>

          {isLoggedIn && user ? (
            <div ref={profileMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen((open) => !open)}
                aria-expanded={isProfileMenuOpen}
                className="flex items-center gap-1 [font:var(--t-label-default-medium)] text-[var(--text-default)] hover:text-[var(--color-primary)]"
              >
                <User size={22} />
                <span className="hidden lg:inline">{user.name}</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform ${isProfileMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 top-full z-30 mt-2 w-48 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] py-1 shadow-lg">
                  <Link
                    href="/profile"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="block px-4 py-2 [font:var(--t-body-default-regular)] text-[var(--text-default)] hover:bg-[var(--bg-pressed)]"
                  >
                    My Account
                  </Link>
                  <Link
                    href="/profile/orders"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="block px-4 py-2 [font:var(--t-body-default-regular)] text-[var(--text-default)] hover:bg-[var(--bg-pressed)]"
                  >
                    My Orders
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left [font:var(--t-body-default-regular)] text-[var(--red-03)] hover:bg-[var(--bg-pressed)]"
                  >
                    <LogOut size={14} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="flex shrink-0 items-center gap-1 [font:var(--t-label-default-medium)] text-[var(--text-default)] hover:text-[var(--color-primary)]"
            >
              <User size={22} />
              <span className="hidden lg:inline">Login</span>
            </Link>
          )}
        </div>
      </div>

      <ShoppingCartDrawer isOpen={isCartOpen} onClose={closeCart} />
    </header>
  );
}
