"use server";

import { createClient } from "@/lib/supabase/server";

async function requireUserId() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Not authenticated.");
  return { supabase, userId: data.user.id };
}

export async function addToWishlist(productId: string) {
  const { supabase, userId } = await requireUserId();
  const { error } = await supabase
    .from("wishlist_items")
    .upsert({ user_id: userId, product_id: productId }, { onConflict: "user_id,product_id" });
  if (error) throw error;
}

export async function removeFromWishlist(productId: string) {
  const { supabase, userId } = await requireUserId();
  const { error } = await supabase
    .from("wishlist_items")
    .delete()
    .eq("user_id", userId)
    .eq("product_id", productId);
  if (error) throw error;
}

export async function fetchWishlistItems() {
  const { supabase, userId } = await requireUserId();
  const { data, error } = await supabase
    .from("wishlist_items")
    .select("product_id, products(id, name, price, image_url)")
    .eq("user_id", userId);
  if (error) throw error;
  return data;
}
