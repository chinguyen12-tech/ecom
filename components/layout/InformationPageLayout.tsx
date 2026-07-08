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
        <ul className="flex gap-2 border-b border-[var(--border-default)]">
          {infoPages.map((page) => {
            const active = pathname === page.href;
            return (
              <li key={page.href} className="shrink-0">
                <Link
                  href={page.href}
                  aria-current={active ? "page" : undefined}
                  className={`block whitespace-nowrap border-b-2 px-3 py-2 [font:var(--t-label-default-medium)] ${
                    active
                      ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                      : "border-transparent text-[var(--text-hint)] hover:text-[var(--color-primary)]"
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
                      className={`block rounded-md px-3 py-2 [font:var(--t-label-default-medium)] transition-colors ${
                        active
                          ? "bg-[var(--color-primary)] text-white"
                          : "text-[var(--text-default)] hover:bg-[var(--bg-pressed)] hover:text-[var(--color-primary)]"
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
          <h1 className="[font:var(--t-headline-default-bold)] text-[var(--text-default)]">{title}</h1>
          {description && <p className="mt-2 [font:var(--t-body-default-regular)] text-[var(--text-hint)]">{description}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </main>
  );
}
