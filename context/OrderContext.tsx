"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Loader2, Package, PackageCheck, Truck, type LucideIcon } from "lucide-react";
import type { CartItem } from "./CartContext";
import type { OrderTimelineEvent } from "@/components/checkout/OrderTimeline";
import { useAuth } from "./AuthContext";
import { fetchOrders, placeOrder } from "@/lib/actions/orders";

export type OrderStatus = "placed" | "processing" | "shipped" | "delivered";
export type PaymentMethod = "cod" | "credit-card" | "bank-transfer";

export interface ShippingInfo {
  fullName: string;
  phone: string;
  address: string;
  city: string;
}

export interface Order {
  id: string;
  date: string;
  placedAt: string;
  status: OrderStatus;
  items: CartItem[];
  total: number;
  shipping: ShippingInfo;
  paymentMethod: PaymentMethod;
}

const PROCESSING_DELAY_MS = 24 * 60 * 60 * 1000;

// The status stored on the order never mutates on its own — this derives what
// should be *displayed* right now, so a "placed" order automatically reads as
// "processing" once 24h have passed since it was placed, without needing a
// background job to rewrite state. Anything already past "placed" (shipped,
// delivered, or a hypothetical future status) is left alone.
export function getEffectiveStatus(order: Order): OrderStatus {
  if (order.status === "placed" && Date.now() - new Date(order.placedAt).getTime() >= PROCESSING_DELAY_MS) {
    return "processing";
  }
  return order.status;
}

interface OrderContextValue {
  orders: Order[];
  getOrderById: (id: string) => Order | undefined;
  hasPurchased: (productId: string) => boolean;
  addOrder: (order: {
    items: CartItem[];
    total: number;
    shipping: ShippingInfo;
    paymentMethod: PaymentMethod;
  }) => Promise<Order>;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

// Row shape from fetchOrders' `orders` + embedded `order_items` join.
interface OrderRow {
  id: string;
  placed_at: string;
  status: OrderStatus;
  total: number;
  shipping_full_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  payment_method: PaymentMethod;
  order_items: {
    product_id: string;
    name: string;
    price: number;
    image_url: string | null;
    quantity: number;
  }[];
}

function mapOrderRow(row: OrderRow): Order {
  return {
    id: row.id,
    date: row.placed_at.slice(0, 10),
    placedAt: row.placed_at,
    status: row.status,
    items: row.order_items.map((item) => ({
      id: item.product_id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      imageUrl: item.image_url ?? undefined,
    })),
    total: row.total,
    shipping: {
      fullName: row.shipping_full_name,
      phone: row.shipping_phone,
      address: row.shipping_address,
      city: row.shipping_city,
    },
    paymentMethod: row.payment_method,
  };
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    async function hydrate() {
      if (!isLoggedIn) {
        setOrders([]);
        return;
      }
      const rows = await fetchOrders();
      setOrders((rows as OrderRow[]).map(mapOrderRow));
    }
    hydrate();
  }, [isLoggedIn]);

  const getOrderById = useCallback(
    (id: string) => orders.find((order) => order.id === id),
    [orders]
  );

  // Reviews are gated on this, so "purchased" means the strict thing a review
  // policy needs: a delivered order containing the product — not merely a
  // placed/processing/shipped order, which the customer could still cancel or
  // never receive.
  const hasPurchased = useCallback(
    (productId: string) =>
      orders.some(
        (order) => order.status === "delivered" && order.items.some((item) => item.id === productId)
      ),
    [orders]
  );

  // Unlike Cart/Wishlist, this can't be optimistic — the order id is
  // server-generated and checkout needs it before rendering the confirmation
  // step, so this is the one context method that became async.
  const addOrder = useCallback<OrderContextValue["addOrder"]>(async (input) => {
    const created = await placeOrder(input);
    setOrders((prev) => [created, ...prev]);
    return created;
  }, []);

  const value = useMemo(
    () => ({ orders, getOrderById, hasPurchased, addOrder }),
    [orders, getOrderById, hasPurchased, addOrder]
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}

const statusSequence: OrderStatus[] = ["placed", "processing", "shipped", "delivered"];

const statusLabels: Record<OrderStatus, string> = {
  placed: "Order Placed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
};

const statusIcons: Record<OrderStatus, LucideIcon> = {
  placed: Package,
  processing: Loader2,
  shipped: Truck,
  delivered: PackageCheck,
};

const statusDescriptions: Record<OrderStatus, string> = {
  placed: "We've received your order.",
  processing: "Your items are being prepared.",
  shipped: "Package handed off to the carrier.",
  delivered: "Package delivered.",
};

export function buildTimelineEvents(order: Order): OrderTimelineEvent[] {
  const currentIndex = statusSequence.indexOf(getEffectiveStatus(order));
  const orderDate = new Date(order.date);

  return statusSequence.map((status, index) => {
    const eventDate = new Date(orderDate);
    eventDate.setDate(eventDate.getDate() + index * 2);

    const isCompleted = index < currentIndex;
    const isCurrent = index === currentIndex;

    return {
      id: status,
      label: statusLabels[status],
      description: statusDescriptions[status],
      date: index <= currentIndex ? eventDate.toISOString().slice(0, 10) : undefined,
      status: isCompleted ? "completed" : isCurrent ? "current" : "upcoming",
      icon: statusIcons[status],
    };
  });
}

export function statusLabel(status: OrderStatus): string {
  return statusLabels[status];
}
