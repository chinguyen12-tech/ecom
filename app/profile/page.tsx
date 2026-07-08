"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { useAuth, type UserProfile } from "@/context/AuthContext";
import { useOrders, getEffectiveStatus, statusLabel, type OrderStatus } from "@/context/OrderContext";
import { formatVND } from "@/lib/format";

const statusStyles: Record<OrderStatus, string> = {
  placed: "bg-[var(--black-03)] text-[var(--text-default)]",
  processing: "bg-[var(--orange-08)] text-[var(--orange-03)]",
  shipped: "bg-[var(--blue-08)] text-[var(--blue-03)]",
  delivered: "bg-[var(--green-08)] text-[var(--green-03)]",
};

const accountNav = [
  { label: "Account", href: "/profile" },
  { label: "Orders", href: "/profile/orders" },
  { label: "Wishlist", href: "/wishlist" },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function ProfilePage() {
  const { isLoggedIn, user, updateProfile } = useAuth();
  const { orders } = useOrders();
  const pathname = usePathname();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<UserProfile>(
    user ?? { name: "", email: "", phone: "", address: "" }
  );

  if (!isLoggedIn || !user) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <h1 className="[font:var(--t-headline-default-bold)]">My Account</h1>
        <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">
          Please log in to view your account.
        </p>
        <Link
          href="/auth/login"
          className="mt-6 rounded-md bg-[var(--color-primary)] px-6 py-3 [font:var(--t-action-s-bold)] text-white"
        >
          Login
        </Link>
      </main>
    );
  }

  function startEditing() {
    setForm(user!);
    setIsEditing(true);
  }

  function updateField(field: keyof UserProfile, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateProfile(form);
    setIsEditing(false);
  }

  const recentOrders = orders.slice(0, 2);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      {/* Mobile / tablet: horizontal scrollable tabs */}
      <nav aria-label="Account" className="-mx-4 mb-6 overflow-x-auto px-4 lg:hidden">
        <ul className="flex gap-2 border-b border-[var(--border-default)]">
          {accountNav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`block whitespace-nowrap border-b-2 px-3 py-2 [font:var(--t-label-default-medium)] ${
                    active
                      ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                      : "border-transparent text-[var(--text-hint)] hover:text-[var(--color-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Desktop: sidebar */}
        <aside className="hidden lg:block lg:w-56 lg:shrink-0">
          <div className="sticky top-24 rounded-2xl bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-light)]">
            <div className="mb-5 flex items-center gap-3 border-b border-[var(--border-default)] pb-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--pink-09)] [font:var(--t-header-default-bold)] text-[var(--color-primary)]">
                {initials(user.name) || "?"}
              </div>
              <div className="min-w-0">
                <div className="truncate [font:var(--t-header-default-bold)] text-[var(--text-default)]">
                  {user.name}
                </div>
                <div className="truncate [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
                  {user.email}
                </div>
              </div>
            </div>
            <nav className="flex flex-col gap-0.5">
              {accountNav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-md px-3 py-2.5 [font:var(--t-label-default-medium)] ${
                      active
                        ? "bg-[var(--pink-09)] text-[var(--color-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-default)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          <h1 className="mb-6 [font:var(--t-headline-default-bold)]">My Account</h1>

          {isEditing ? (
            <form
              onSubmit={handleSave}
              className="mb-5 space-y-4 rounded-2xl bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-light)]"
            >
              <h3 className="mb-2 [font:var(--t-header-m-bold)]">Personal Information</h3>
              <div>
                <label className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-default)]">
                  Full Name
                </label>
                <input
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-default)]">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-default)]">
                  Phone
                </label>
                <input
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="Add a phone number"
                  className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block [font:var(--t-label-default-medium)] text-[var(--text-default)]">
                  Address
                </label>
                <input
                  value={form.address}
                  onChange={(event) => updateField("address", event.target.value)}
                  placeholder="Add an address"
                  className="w-full rounded-md border border-[var(--border-default)] px-3 py-2 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 rounded-md border border-[var(--border-default)] py-2 [font:var(--t-action-s-bold)] text-[var(--text-default)] hover:bg-[var(--bg-pressed)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-md bg-[var(--color-primary)] py-2 [font:var(--t-action-s-bold)] text-white hover:bg-[var(--color-primary-hover)]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="mb-5 rounded-2xl bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-light)]">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="[font:var(--t-header-m-bold)]">Personal Information</h3>
                <button
                  type="button"
                  onClick={startEditing}
                  className="[font:var(--t-action-xs-bold)] text-[var(--color-primary)] hover:underline"
                >
                  Edit
                </button>
              </div>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <dt className="mb-1 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
                    Full Name
                  </dt>
                  <dd className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">{user.name}</dd>
                </div>
                <div>
                  <dt className="mb-1 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
                    Email
                  </dt>
                  <dd className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">{user.email}</dd>
                </div>
                <div>
                  <dt className="mb-1 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
                    Phone
                  </dt>
                  <dd className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">
                    {user.phone || "Not provided"}
                  </dd>
                </div>
                <div>
                  <dt className="mb-1 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
                    Address
                  </dt>
                  <dd className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">
                    {user.address || "Not provided"}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          <div className="rounded-2xl bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-light)]">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="[font:var(--t-header-m-bold)]">Recent Orders</h3>
              <Link
                href="/profile/orders"
                className="[font:var(--t-action-xs-bold)] text-[var(--color-primary)] hover:underline"
              >
                View all
              </Link>
            </div>
            {recentOrders.length === 0 ? (
              <p className="[font:var(--t-body-default-regular)] text-[var(--text-hint)]">
                You haven&apos;t placed any orders yet.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--border-default)]">
                {recentOrders.map((order) => {
                  const effectiveStatus = getEffectiveStatus(order);
                  return (
                    <li key={order.id}>
                      <Link
                        href={`/profile/orders/${order.id}`}
                        className="flex items-center justify-between gap-4 py-3.5 hover:bg-[var(--bg-default)]"
                      >
                        <div>
                          <div className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">
                            #{order.id}
                          </div>
                          <div className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">
                            {order.date}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span
                            className={`rounded-full px-2 py-1 [font:var(--t-action-xxs-bold)] ${statusStyles[effectiveStatus]}`}
                          >
                            {statusLabel(effectiveStatus)}
                          </span>
                          <span className="[font:var(--t-label-default-medium)] text-[var(--text-default)]">
                            {formatVND(order.total)}
                          </span>
                          <ChevronRight size={16} className="shrink-0 text-[var(--text-hint)]" />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
