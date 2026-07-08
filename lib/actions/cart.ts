"use server";

import { createClient } from "@/lib/supabase/server";

async function requireUserId() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Not authenticated.");
  return { supabase, userId: data.user.id };
}

export async function addToCart(productId: string, quantity: number) {
  const { supabase, userId } = await requireUserId();
  const { data: existing } = await supabase
    .from("cart_items")
    .select("quantity")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .maybeSingle();

  const nextQuantity = (existing?.quantity ?? 0) + quantity;

  const { error } = await supabase
    .from("cart_items")
    .upsert(
      { user_id: userId, product_id: productId, quantity: nextQuantity },
      { onConflict: "user_id,product_id" }
    );
  if (error) throw error;
}

export async function updateCartQuantity(productId: string, quantity: number) {
  const { supabase, userId } = await requireUserId();
  if (quantity < 1) {
    await removeFromCart(productId);
    return;
  }
  const { error } = await supabase
    .from("cart_items")
    .update({ quantity })
    .eq("user_id", userId)
    .eq("product_id", productId);
  if (error) throw error;
}

export async function removeFromCart(productId: string) {
  const { supabase, userId } = await requireUserId();
  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("user_id", userId)
    .eq("product_id", productId);
  if (error) throw error;
}

export async function clearCart() {
  const { supabase, userId } = await requireUserId();
  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId);
  if (error) throw error;
}

export async function fetchCartItems() {
  const { supabase, userId } = await requireUserId();
  const { data, error } = await supabase
    .from("cart_items")
    .select("product_id, quantity, products(id, name, price, image_url)")
    .eq("user_id", userId);
  if (error) throw error;
  return data;
}
