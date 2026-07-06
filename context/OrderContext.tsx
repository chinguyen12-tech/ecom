"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Loader2, Package, PackageCheck, Truck, type LucideIcon } from "lucide-react";
import type { CartItem } from "./CartContext";
import type { OrderTimelineEvent } from "@/components/checkout/OrderTimeline";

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
  }) => Order;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

const mockShipping: ShippingInfo = {
  fullName: "Nguyen Van A",
  phone: "0901234567",
  address: "123 Le Loi",
  city: "Ho Chi Minh City",
};

// Seed data stands in for a real orders API, so My Orders / Order Detail have something to render.
const initialOrders: Order[] = [
  {
    id: "1001",
    date: "2026-06-28",
    placedAt: "2026-06-28T00:00:00.000Z",
    status: "shipped",
    items: [
      { id: "7", name: "Mechanical Keyboard", price: 2190000, quantity: 1 },
      { id: "9", name: "Skincare Serum Set", price: 690000, quantity: 2 },
    ],
    total: 2190000 + 690000 * 2,
    shipping: mockShipping,
    paymentMethod: "credit-card",
  },
  {
    id: "1000",
    date: "2026-05-14",
    placedAt: "2026-05-14T00:00:00.000Z",
    status: "delivered",
    items: [{ id: "1", name: "Classic White Sneakers", price: 1590000, quantity: 1 }],
    total: 1590000,
    shipping: mockShipping,
    paymentMethod: "cod",
  },
  {
    id: "0999",
    date: "2026-04-02",
    placedAt: "2026-04-02T00:00:00.000Z",
    status: "delivered",
    items: [{ id: "10", name: "Leather Watch", price: 4500000, quantity: 1 }],
    total: 4500000,
    shipping: mockShipping,
    paymentMethod: "bank-transfer",
  },
  {
    id: "0998",
    date: "2026-03-10",
    placedAt: "2026-03-10T00:00:00.000Z",
    status: "delivered",
    items: [{ id: "7", name: "Mechanical Keyboard", price: 2190000, quantity: 1 }],
    total: 2190000,
    shipping: mockShipping,
    paymentMethod: "credit-card",
  },
];

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  // A monotonic counter, not derived from `orders` state, so id generation stays
  // synchronous and pure: it increments exactly once per addOrder() call, immune
  // to React re-invoking the setOrders updater (e.g. under Strict Mode).
  const nextOrderNumberRef = useRef(
    initialOrders.reduce((max, order) => Math.max(max, Number(order.id) || 0), 1000)
  );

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

  const addOrder = useCallback<OrderContextValue["addOrder"]>((input) => {
    nextOrderNumberRef.current += 1;
    const now = new Date();

    const created: Order = {
      id: String(nextOrderNumberRef.current),
      date: now.toISOString().slice(0, 10),
      placedAt: now.toISOString(),
      status: "placed",
      ...input,
    };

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
