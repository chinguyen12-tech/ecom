"use client";

import { useEffect, useState } from "react";
import { Filter, Star } from "lucide-react";
import { formatVND } from "@/lib/format";

export interface FilterCategory {
  id: string;
  label: string;
}

export interface ProductFilters {
  categories: string[];
  maxPrice: number;
  minRating: number | null;
  inStockOnly: boolean;
}

export interface FilterSidebarProps {
  categories?: FilterCategory[];
  minPrice?: number;
  maxPrice?: number;
  onFilterChange?: (filters: ProductFilters) => void;
}

const defaultCategories: FilterCategory[] = [
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "accessories", label: "Accessories" },
  { id: "tech", label: "Tech" },
  { id: "beauty", label: "Beauty" },
];

const ratingOptions = [4, 3, 2, 1];

export default function FilterSidebar({
  categories = defaultCategories,
  minPrice = 0,
  maxPrice = 5000000,
  onFilterChange,
}: FilterSidebarProps) {
  // Collapsed by default below lg so mobile visitors see products first
  // instead of scrolling through the whole filter panel; `lg:block` on the
  // panel itself keeps it always visible on desktop regardless of this state.
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceLimit, setPriceLimit] = useState(maxPrice);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    onFilterChange?.({
      categories: selectedCategories,
      maxPrice: priceLimit,
      minRating,
      inStockOnly,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategories, priceLimit, minRating, inStockOnly]);

  function toggleCategory(id: string) {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  return (
    <aside className="w-full max-w-xs">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="mb-4 flex w-full items-center justify-between text-sm font-semibold text-gray-900 lg:pointer-events-none"
      >
        <span className="flex items-center gap-2">
          <Filter size={16} />
          Filters
        </span>
        <span className="text-xs font-normal text-gray-500 lg:hidden">
          {isOpen ? "Hide" : "Show"}
        </span>
      </button>

      <div className={`${isOpen ? "block" : "hidden"} space-y-5 lg:block`}>
        <details open className="border-b border-gray-200 pb-4">
          <summary className="cursor-pointer text-sm font-semibold text-gray-800">
            Category
          </summary>
          <ul className="mt-3 space-y-2">
            {categories.map((category) => (
              <li key={category.id}>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category.id)}
                    onChange={() => toggleCategory(category.id)}
                  />
                  {category.label}
                </label>
              </li>
            ))}
          </ul>
        </details>

        <details open className="border-b border-gray-200 pb-4">
          <summary className="cursor-pointer text-sm font-semibold text-gray-800">
            Price Range
          </summary>
          <div className="mt-3">
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              step={50000}
              value={priceLimit}
              onChange={(event) => setPriceLimit(Number(event.target.value))}
              className="w-full accent-black"
            />
            <div className="mt-1 flex justify-between text-xs text-gray-500">
              <span>{formatVND(minPrice)}</span>
              <span>Up to {formatVND(priceLimit)}</span>
            </div>
          </div>
        </details>

        <details open className="border-b border-gray-200 pb-4">
          <summary className="cursor-pointer text-sm font-semibold text-gray-800">
            Rating
          </summary>
          <ul className="mt-3 space-y-2">
            {ratingOptions.map((option) => (
              <li key={option}>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === option}
                    onChange={() => setMinRating(option)}
                  />
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < option ? "fill-current text-yellow-400" : "text-gray-300"}
                      />
                    ))}
                  </span>
                  <span>& up</span>
                </label>
              </li>
            ))}
          </ul>
          {minRating !== null && (
            <button
              type="button"
              onClick={() => setMinRating(null)}
              className="mt-2 text-xs text-gray-400 underline"
            >
              Clear rating filter
            </button>
          )}
        </details>

        <details open>
          <summary className="cursor-pointer text-sm font-semibold text-gray-800">
            Availability
          </summary>
          <label className="mt-3 flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => setInStockOnly(event.target.checked)}
            />
            In Stock Only
          </label>
        </details>
      </div>
    </aside>
  );
}
