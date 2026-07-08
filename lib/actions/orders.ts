"use server";

import { createClient } from "@/lib/supabase/server";

interface PlaceOrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface PlaceOrderInput {
  items: PlaceOrderItem[];
  total: number;
  shipping: { fullName: string; phone: string; address: string; city: string };
  paymentMethod: "cod" | "credit-card" | "bank-transfer";
}

export async function placeOrder(input: PlaceOrderInput) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error("Not authenticated.");

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: userData.user.id,
      total: input.total,
      shipping_full_name: input.shipping.fullName,
      shipping_phone: input.shipping.phone,
      shipping_address: input.shipping.address,
      shipping_city: input.shipping.city,
      payment_method: input.paymentMethod,
    })
    .select()
    .single();
  if (orderError) throw orderError;

  const { error: itemsError } = await supabase.from("order_items").insert(
    input.items.map((item) => ({
      order_id: order.id,
      product_id: item.id,
      name: item.name,
      price: item.price,
      image_url: item.imageUrl ?? null,
      quantity: item.quantity,
    }))
  );
  if (itemsError) throw itemsError;

  return {
    id: order.id as string,
    date: (order.placed_at as string).slice(0, 10),
    placedAt: order.placed_at as string,
    status: order.status as "placed" | "processing" | "shipped" | "delivered",
    items: input.items.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrl,
    })),
    total: order.total as number,
    shipping: input.shipping,
    paymentMethod: input.paymentMethod,
  };
}

export async function fetchOrders() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error("Not authenticated.");

  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("user_id", userData.user.id)
    .order("placed_at", { ascending: false });
  if (error) throw error;
  return data;
}
