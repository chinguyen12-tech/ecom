"use client";

import { useMemo, useState } from "react";
import FilterSidebar, { type ProductFilters } from "./FilterSidebar";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import type { Product } from "@/lib/data/products";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const initialFilters: ProductFilters = {
  categories: [],
  maxPrice: 5000000,
  minRating: null,
  inStockOnly: false,
};

export interface ProductListingWithFiltersProps {
  products: Product[];
  basePath: string;
  emptyMessage?: string;
}

// Shared by the Products, Search, and Category pages so the filter sidebar
// (category/price/rating/stock) is available anywhere a product grid is
// shown, not just on /products — each page just supplies its own base list.
export default function ProductListingWithFilters({
  products,
  basePath,
  emptyMessage = "No products match your filters.",
}: ProductListingWithFiltersProps) {
  const [filters, setFilters] = useState<ProductFilters>(initialFilters);
  const [sort, setSort] = useState<SortOption>("featured");

  // `products` already carries live rating/reviewCount joined server-side
  // from the products_with_ratings view, so no client-side recomputation is
  // needed before filtering/sorting by rating.
  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }
      if (product.price > filters.maxPrice) return false;
      if (filters.minRating !== null && product.rating < filters.minRating) return false;
      if (filters.inStockOnly && !product.inStock) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        return [...filtered].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...filtered].sort((a, b) => b.price - a.price);
      case "rating":
        return [...filtered].sort((a, b) => b.rating - a.rating);
      default:
        return filtered;
    }
  }, [products, filters, sort]);

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <FilterSidebar onFilterChange={setFilters} />
      <div className="flex-1">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="[font:var(--t-description-default-regular)] text-[var(--text-hint)]">
            {filteredProducts.length} product{filteredProducts.length === 1 ? "" : "s"}
          </p>
          <label className="flex items-center gap-2 [font:var(--t-label-default-medium)] text-[var(--text-secondary)]">
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="rounded-md border border-[var(--border-default)] px-2 py-1 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </label>
        </div>

        {filteredProducts.length === 0 ? (
          <p className="py-16 text-center [font:var(--t-body-default-regular)] text-[var(--text-hint)]">{emptyMessage}</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        )}

        <div className="mt-8">
          <Pagination
            currentPage={1}
            totalPages={Math.max(1, Math.ceil(filteredProducts.length / 8))}
            basePath={basePath}
          />
        </div>
      </div>
    </div>
  );
}
