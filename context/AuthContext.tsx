"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface PendingCartItem {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
}

export type PendingAction =
  | { type: "cart"; item: PendingCartItem }
  | { type: "buyNow"; item: PendingCartItem }
  | { type: "wishlist"; item: PendingCartItem }
  | { type: "review"; productId: string; productName: string };

interface AuthContextValue {
  isLoggedIn: boolean;
  user: UserProfile | null;
  login: (user: UserProfile) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  isAuthModalOpen: boolean;
  pendingAction: PendingAction | null;
  requestAuth: (action: PendingAction) => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  const login = useCallback((profile: UserProfile) => {
    setUser(profile);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  }, []);

  // requestAuth is called by any "must be logged in" action (Add to Cart, favorite,
  // write a review) instead of redirecting away. It opens the modal in place and
  // remembers what the user was trying to do, so the action can be replayed the
  // moment login succeeds — see components/auth/AuthGateModal.tsx.
  const requestAuth = useCallback((action: PendingAction) => {
    setPendingAction(action);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
    setPendingAction(null);
  }, []);

  const value = useMemo(
    () => ({
      isLoggedIn: user !== null,
      user,
      login,
      logout,
      updateProfile,
      isAuthModalOpen,
      pendingAction,
      requestAuth,
      closeAuthModal,
    }),
    [user, login, logout, updateProfile, isAuthModalOpen, pendingAction, requestAuth, closeAuthModal]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
