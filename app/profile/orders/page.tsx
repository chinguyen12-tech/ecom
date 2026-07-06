"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useOrders, getEffectiveStatus, statusLabel, type OrderStatus } from "@/context/OrderContext";
import { formatVND } from "@/lib/format";

const statusStyles: Record<OrderStatus, string> = {
  placed: "bg-gray-100 text-gray-700",
  processing: "bg-amber-100 text-amber-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-green-100 text-green-700",
};

export default function OrdersPage() {
  const { isLoggedIn } = useAuth();
  const { orders } = useOrders();

  if (!isLoggedIn) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">My Orders</h1>
        <p className="mt-2 text-sm text-gray-500">Please log in to view your order history.</p>
        <Link href="/auth/login" className="mt-6 rounded-md bg-black px-6 py-3 text-sm text-white">
          Login
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-sm text-gray-500">You haven&apos;t placed any orders yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order) => {
                const effectiveStatus = getEffectiveStatus(order);
                return (
                  <tr key={order.id}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900">
                      #{order.id}
                    </td>
                    <td className="max-w-xs truncate px-4 py-3 text-gray-700">
                      {order.items.map((item) => item.name).join(", ")}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-500">{order.date}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-medium ${statusStyles[effectiveStatus]}`}
                      >
                        {statusLabel(effectiveStatus)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900">
                      {formatVND(order.total)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <Link
                        href={`/profile/orders/${order.id}`}
                        className="text-sm font-medium text-black underline"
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
