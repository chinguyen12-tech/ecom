"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export interface MegaMenuLink {
  label: string;
  href: string;
}

export interface MegaMenuGroup {
  heading: string;
  links: MegaMenuLink[];
}

export interface MegaMenuCategory {
  label: string;
  href: string;
  groups?: MegaMenuGroup[];
}

export interface MegaMenuProps {
  categories: MegaMenuCategory[];
}

export default function MegaMenu({ categories }: MegaMenuProps) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenLabel(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav ref={navRef} className="hidden lg:flex lg:items-center lg:gap-1">
      {categories.map((category) => {
        const hasGroups = !!category.groups?.length;
        const isOpen = openLabel === category.label;

        return (
          <div
            key={category.label}
            className="relative"
            onMouseEnter={() => hasGroups && setOpenLabel(category.label)}
            onMouseLeave={() => hasGroups && setOpenLabel(null)}
          >
            <Link
              href={category.href}
              className="flex items-center gap-1 px-3 py-2 [font:var(--t-label-default-medium)] text-[var(--text-default)] hover:text-[var(--color-primary)]"
              aria-expanded={hasGroups ? isOpen : undefined}
              onFocus={() => hasGroups && setOpenLabel(category.label)}
              onClick={() => setOpenLabel(null)}
            >
              {category.label}
              {hasGroups && (
                <ChevronDown
                  size={14}
                  className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              )}
            </Link>

            {hasGroups && isOpen && (
              <div className="absolute left-0 top-full z-30 flex min-w-[480px] gap-8 rounded-b-lg border border-t-0 border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-lg">
                {category.groups!.map((group) => (
                  <div key={group.heading} className="min-w-[140px]">
                    <h3 className="mb-2 [font:var(--t-header-xs-semibold)] uppercase text-[var(--text-hint)]">
                      {group.heading}
                    </h3>
                    <ul className="space-y-2">
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="[font:var(--t-body-default-regular)] text-[var(--text-default)] hover:text-[var(--color-primary)]"
                            onClick={() => setOpenLabel(null)}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
