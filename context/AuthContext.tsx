"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createClient } from "@/lib/supabase/client";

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
  const supabaseRef = useRef(createClient());

  // Hydrates `user` from the real Supabase session on mount, and keeps it in
  // sync across tabs / token refresh / sign-out via onAuthStateChange. This
  // replaces the old "always logged out on load" mock behavior.
  useEffect(() => {
    const supabase = supabaseRef.current;

    async function hydrateProfile(userId: string, fallbackEmail: string) {
      const { data } = await supabase
        .from("profiles")
        .select("name,email,phone,address")
        .eq("id", userId)
        .maybeSingle();
      setUser(data ?? { name: "", email: fallbackEmail, phone: "", address: "" });
    }

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) hydrateProfile(data.user.id, data.user.email ?? "");
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        hydrateProfile(session.user.id, session.user.email ?? "");
      } else {
        setUser(null);
      }
    });

    return () => subscription.subscription.unsubscribe();
  }, []);

  // Called by the login/register forms right after a successful Supabase
  // auth call, so the UI updates immediately instead of waiting for the
  // onAuthStateChange round-trip.
  const login = useCallback((profile: UserProfile) => {
    setUser(profile);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    supabaseRef.current.auth.signOut();
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
    supabaseRef.current.auth.getUser().then(({ data }) => {
      if (!data.user) return;
      supabaseRef.current.from("profiles").update(updates).eq("id", data.user.id);
    });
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
