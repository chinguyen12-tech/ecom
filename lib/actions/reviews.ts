"use server";

import { createClient } from "@/lib/supabase/server";

export interface SubmitReviewInput {
  productId: string;
  rating: number;
  comment: string;
}

export async function submitReview(input: SubmitReviewInput) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error("Not authenticated.");

  // Defense in depth: the UI already gates review-writing behind
  // hasPurchased(), but that's a client-side check — re-verify here so a
  // fabricated write can't pollute publicly-visible review content.
  const { count } = await supabase
    .from("orders")
    .select("order_items!inner(product_id)", { count: "exact", head: true })
    .eq("user_id", userData.user.id)
    .eq("status", "delivered")
    .eq("order_items.product_id", input.productId);

  if (!count) throw new Error("You have not purchased this item yet.");

  const { data: profile } = await supabase
    .from("profiles")
    .select("name")
    .eq("id", userData.user.id)
    .single();

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      product_id: input.productId,
      user_id: userData.user.id,
      author_name: profile?.name || "Member",
      rating: input.rating,
      comment: input.comment,
    })
    .select()
    .single();
  if (error) throw error;

  return {
    id: data.id as string,
    productId: data.product_id as string,
    authorName: data.author_name as string,
    rating: data.rating as number,
    comment: data.comment as string,
    createdAt: (data.created_at as string).slice(0, 10),
  };
}

export async function fetchReviewsForProduct(productId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}
