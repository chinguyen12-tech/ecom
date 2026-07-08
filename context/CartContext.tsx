"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { addToCart, clearCart as clearCartAction, fetchCartItems, removeFromCart, updateCartQuantity } from "@/lib/actions/cart";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

// Row shape from fetchCartItems' `cart_items` + embedded `products` join.
// This is a many-to-one embed (many cart_items -> one product), so
// PostgREST returns `products` as a single object, not an array.
interface CartRow {
  product_id: string;
  quantity: number;
  products: { id: string; name: string; price: number; image_url: string | null } | null;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Cart is per-user (every add-to-cart is already gated behind login via
  // AuthGateModal), so hydrate from Supabase whenever the user logs in, and
  // clear local state on logout.
  useEffect(() => {
    async function hydrate() {
      if (!isLoggedIn) {
        setItems([]);
        return;
      }
      const rows = await fetchCartItems();
      setItems(
        (rows as unknown as CartRow[])
          .filter((row) => row.products)
          .map((row) => ({
            id: row.product_id,
            name: row.products!.name,
            price: row.products!.price,
            quantity: row.quantity,
            imageUrl: row.products!.image_url ?? undefined,
          }))
      );
    }
    hydrate();
  }, [isLoggedIn]);

  const addItem = useCallback<CartContextValue["addItem"]>((item, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { ...item, quantity }];
    });
    addToCart(item.id, quantity).catch(() => {
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    removeFromCart(id).catch(() => {});
  }, []);

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity < 1) {
        removeItem(id);
        return;
      }
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
      updateCartQuantity(id, quantity).catch(() => {});
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    clearCartAction().catch(() => {});
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      subtotal,
      itemCount,
      isOpen,
      openCart,
      closeCart,
    }),
    [items, addItem, removeItem, updateQuantity, clearCart, subtotal, itemCount, isOpen, openCart, closeCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
