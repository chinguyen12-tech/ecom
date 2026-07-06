"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Breadcrumb from "./Breadcrumb";

export interface InfoNavItem {
  label: string;
  href: string;
}

// Single source of truth for the 4 informational pages — both the desktop
// sidebar and the mobile tab strip below render from this list, so adding a
// 5th page (or renaming one) only requires editing this array.
export const infoPages: InfoNavItem[] = [
  { label: "Contact Us", href: "/contact" },
  { label: "Exchange & Refund", href: "/exchange-refund" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export interface InformationPageLayoutProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function InformationPageLayout({
  title,
  description,
  children,
}: InformationPageLayoutProps) {
  const pathname = usePathname();

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: title }]} />

      {/* Mobile / tablet: horizontal scrollable tabs */}
      <nav aria-label="Information pages" className="mt-6 -mx-4 overflow-x-auto px-4 lg:hidden">
        <ul className="flex gap-2 border-b border-gray-200">
          {infoPages.map((page) => {
            const active = pathname === page.href;
            return (
              <li key={page.href} className="shrink-0">
                <Link
                  href={page.href}
                  aria-current={active ? "page" : undefined}
                  className={`block whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium ${
                    active
                      ? "border-black text-black"
                      : "border-transparent text-gray-500 hover:text-black"
                  }`}
                >
                  {page.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-8 flex flex-col gap-10 lg:flex-row">
        {/* Desktop: sidebar nav */}
        <aside className="hidden lg:block lg:w-56 lg:shrink-0">
          <nav aria-label="Information pages">
            <ul className="space-y-1">
              {infoPages.map((page) => {
                const active = pathname === page.href;
                return (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "bg-black text-white"
                          : "text-gray-700 hover:bg-gray-100 hover:text-black"
                      }`}
                    >
                      {page.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
          {description && <p className="mt-2 text-sm text-gray-500">{description}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </main>
  );
}
