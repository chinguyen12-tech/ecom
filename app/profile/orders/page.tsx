"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useOrders, getEffectiveStatus, statusLabel, type OrderStatus } from "@/context/OrderContext";
import { formatVND } from "@/lib/format";

const statusStyles: Record<OrderStatus, string> = {
  placed: "bg-[var(--black-03)] text-[var(--text-default)]",
  processing: "bg-[var(--orange-08)] text-[var(--orange-03)]",
  shipped: "bg-[var(--blue-08)] text-[var(--blue-03)]",
  delivered: "bg-[var(--green-08)] text-[var(--green-03)]",
};

export default function OrdersPage() {
  const { isLoggedIn } = useAuth();
  const { orders } = useOrders();

  if (!isLoggedIn) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <h1 className="[font:var(--t-headline-default-bold)]">My Orders</h1>
        <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">Please log in to view your order history.</p>
        <Link href="/auth/login" className="mt-6 rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white">
          Login
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 [font:var(--t-headline-default-bold)]">My Orders</h1>
      {orders.length === 0 ? (
        <p className="[font:var(--t-body-default-regular)] text-[var(--text-hint)]">You haven&apos;t placed any orders yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-[var(--bg-surface)] shadow-[var(--shadow-light)]">
          <table className="w-full text-left">
            <thead className="bg-[var(--bg-default)] uppercase text-[var(--text-hint)] [font:var(--t-description-xs-regular)]">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-default)]">
              {orders.map((order) => {
                const effectiveStatus = getEffectiveStatus(order);
                return (
                  <tr key={order.id}>
                    <td className="whitespace-nowrap px-4 py-3 [font:var(--t-label-default-medium)] text-[var(--text-default)]">
                      #{order.id}
                    </td>
                    <td className="max-w-xs truncate px-4 py-3 [font:var(--t-body-default-regular)] text-[var(--text-default)]">
                      {order.items.map((item) => item.name).join(", ")}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">{order.date}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-1 [font:var(--t-action-xxs-bold)] ${statusStyles[effectiveStatus]}`}
                      >
                        {statusLabel(effectiveStatus)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 [font:var(--t-label-default-medium)] text-[var(--text-default)]">
                      {formatVND(order.total)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <Link
                        href={`/profile/orders/${order.id}`}
                        className="[font:var(--t-action-xs-bold)] text-[var(--color-primary)] underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
