"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import OrderTimeline from "@/components/checkout/OrderTimeline";
import { buildTimelineEvents, useOrders, type PaymentMethod } from "@/context/OrderContext";
import { formatVND } from "@/lib/format";
import { getProductById } from "@/lib/mockData";

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

const paymentMethodLabels: Record<PaymentMethod, string> = {
  cod: "Cash on Delivery",
  "credit-card": "Credit / Debit Card",
  "bank-transfer": "Bank Transfer",
};

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = use(params);
  const { getOrderById } = useOrders();
  const order = getOrderById(id);

  if (!order) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Order not found</h1>
        <p className="mt-2 text-sm text-gray-500">We couldn&apos;t find an order with that ID.</p>
        <Link
          href="/profile/orders"
          className="mt-6 inline-block rounded-md bg-black px-6 py-3 text-sm text-white"
        >
          View My Orders
        </Link>
      </main>
    );
  }

  const timelineEvents = buildTimelineEvents(order);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Order Detail</h1>
      <p className="text-sm text-gray-500">
        Order #{order.id} &middot; Placed {order.date}
      </p>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Order Status</h2>
        <OrderTimeline events={timelineEvents} />
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Items</h2>
        <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200">
          {order.items.map((item) => {
            const product = getProductById(item.id);
            return (
              <li key={item.id} className="flex items-center gap-4 p-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-gray-100">
                  {product && (
                    <Image src={product.imageUrl} alt={item.name} fill className="object-cover" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty {item.quantity}</p>
                  {order.status === "delivered" && (
                    <Link
                      href={`/products/${item.id}/review`}
                      className="mt-1 inline-block text-xs font-medium text-black underline"
                    >
                      Rate this product
                    </Link>
                  )}
                </div>
                <p className="text-sm font-medium text-gray-900">
                  {formatVND(item.price * item.quantity)}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 space-y-2 rounded-lg border border-gray-200 p-4 text-sm">
          <div className="flex items-center justify-between text-gray-600">
            <span>Subtotal</span>
            <span>{formatVND(order.total)}</span>
          </div>
          <div className="flex items-center justify-between text-gray-600">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex items-center justify-between border-t border-gray-200 pt-2 text-base font-semibold text-gray-900">
            <span>Total</span>
            <span>{formatVND(order.total)}</span>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Shipping &amp; Payment</h2>
        <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-4 text-sm sm:grid-cols-2">
          <div>
            <p className="text-gray-500">Shipping Address</p>
            <p className="mt-1 font-medium text-gray-900">{order.shipping.fullName}</p>
            <p className="text-gray-600">
              {order.shipping.address}, {order.shipping.city}
            </p>
            <p className="text-gray-600">{order.shipping.phone}</p>
          </div>
          <div>
            <p className="text-gray-500">Payment Method</p>
            <p className="mt-1 font-medium text-gray-900">
              {paymentMethodLabels[order.paymentMethod]}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
