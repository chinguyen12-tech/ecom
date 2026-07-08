"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import OrderTimeline from "@/components/checkout/OrderTimeline";
import { buildTimelineEvents, useOrders, type PaymentMethod } from "@/context/OrderContext";
import { formatVND } from "@/lib/format";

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
        <h1 className="[font:var(--t-headline-default-bold)]">Order not found</h1>
        <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">We couldn&apos;t find an order with that ID.</p>
        <Link
          href="/profile/orders"
          className="mt-6 inline-block rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white"
        >
          View My Orders
        </Link>
      </main>
    );
  }

  const timelineEvents = buildTimelineEvents(order);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="[font:var(--t-headline-default-bold)]">Order Detail</h1>
      <p className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">
        Order #{order.id} &middot; Placed {order.date}
      </p>

      <section className="mt-8">
        <h2 className="mb-4 [font:var(--t-header-m-bold)]">Order Status</h2>
        <OrderTimeline events={timelineEvents} />
      </section>

      <section className="mt-10">
        <h2 className="mb-4 [font:var(--t-header-m-bold)]">Items</h2>
        <ul className="divide-y divide-[var(--border-default)] rounded-2xl bg-[var(--bg-surface)] shadow-[var(--shadow-light)]">
          {order.items.map((item) => {
            return (
              <li key={item.id} className="flex items-center gap-4 p-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-[var(--black-03)]">
                  {item.imageUrl && (
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="[font:var(--t-header-default-bold)] text-[var(--text-default)]">{item.name}</p>
                  <p className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">Qty {item.quantity}</p>
                  {order.status === "delivered" && (
                    <Link
                      href={`/products/${item.id}/review`}
                      className="mt-1 inline-block [font:var(--t-action-xs-bold)] text-[var(--color-primary)] underline"
                    >
                      Rate this product
                    </Link>
                  )}
                </div>
                <p className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">
                  {formatVND(item.price * item.quantity)}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 space-y-2 rounded-2xl bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-light)]">
          <div className="flex items-center justify-between [font:var(--t-body-default-regular)] text-[var(--text-secondary)]">
            <span>Subtotal</span>
            <span>{formatVND(order.total)}</span>
          </div>
          <div className="flex items-center justify-between [font:var(--t-body-default-regular)] text-[var(--text-secondary)]">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border-default)] pt-2 [font:var(--t-header-m-bold)] text-[var(--text-default)]">
            <span>Total</span>
            <span>{formatVND(order.total)}</span>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 [font:var(--t-header-m-bold)]">Shipping &amp; Payment</h2>
        <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-light)] sm:grid-cols-2">
          <div>
            <p className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">Shipping Address</p>
            <p className="mt-1 [font:var(--t-label-default-medium)] text-[var(--text-default)]">{order.shipping.fullName}</p>
            <p className="[font:var(--t-body-default-regular)] text-[var(--text-secondary)]">
              {order.shipping.address}, {order.shipping.city}
            </p>
            <p className="[font:var(--t-body-default-regular)] text-[var(--text-secondary)]">{order.shipping.phone}</p>
          </div>
          <div>
            <p className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">Payment Method</p>
            <p className="mt-1 [font:var(--t-label-default-medium)] text-[var(--text-default)]">
              {paymentMethodLabels[order.paymentMethod]}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
