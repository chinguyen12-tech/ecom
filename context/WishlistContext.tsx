"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { addToWishlist, fetchWishlistItems, removeFromWishlist } from "@/lib/actions/wishlist";

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
}

interface WishlistContextValue {
  items: WishlistItem[];
  isWishlisted: (id: string) => boolean;
  toggleItem: (item: WishlistItem) => void;
  removeItem: (id: string) => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

// Many-to-one embed (many wishlist_items -> one product), so PostgREST
// returns `products` as a single object, not an array.
interface WishlistRow {
  product_id: string;
  products: { id: string; name: string; price: number; image_url: string | null } | null;
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  const [items, setItems] = useState<WishlistItem[]>([]);

  useEffect(() => {
    async function hydrate() {
      if (!isLoggedIn) {
        setItems([]);
        return;
      }
      const rows = await fetchWishlistItems();
      setItems(
        (rows as unknown as WishlistRow[])
          .filter((row) => row.products)
          .map((row) => ({
            id: row.product_id,
            name: row.products!.name,
            price: row.products!.price,
            imageUrl: row.products!.image_url ?? undefined,
          }))
      );
    }
    hydrate();
  }, [isLoggedIn]);

  const isWishlisted = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items]
  );

  const toggleItem = useCallback(
    (item: WishlistItem) => {
      const alreadyWishlisted = items.some((i) => i.id === item.id);
      setItems((prev) =>
        alreadyWishlisted ? prev.filter((i) => i.id !== item.id) : [...prev, item]
      );
      const action = alreadyWishlisted ? removeFromWishlist(item.id) : addToWishlist(item.id);
      action.catch(() => {
        setItems((prev) =>
          alreadyWishlisted ? [...prev, item] : prev.filter((i) => i.id !== item.id)
        );
      });
    },
    [items]
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    removeFromWishlist(id).catch(() => {});
  }, []);

  const value = useMemo(
    () => ({ items, isWishlisted, toggleItem, removeItem }),
    [items, isWishlisted, toggleItem, removeItem]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
