"use client";

import { useMemo, useState } from "react";
import FilterSidebar, { type ProductFilters } from "./FilterSidebar";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import { useReviews } from "@/context/ReviewsContext";
import type { Product } from "@/lib/mockData";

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
  const { getRatingSummary } = useReviews();

  // Filtering/sorting by rating has to use the same live-computed number the
  // cards display (via getRatingSummary), not the mock catalog's static
  // rating — otherwise a "4 stars & up" filter could include a product whose
  // card visibly shows fewer stars.
  const productsWithLiveRatings = useMemo(
    () => products.map((product) => ({ ...product, ...getRatingSummary(product.id) })),
    [products, getRatingSummary]
  );

  const filteredProducts = useMemo(() => {
    const filtered = productsWithLiveRatings.filter((product) => {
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
  }, [productsWithLiveRatings, filters, sort]);

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <FilterSidebar onFilterChange={setFilters} />
      <div className="flex-1">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            {filteredProducts.length} product{filteredProducts.length === 1 ? "" : "s"}
          </p>
          <label className="flex items-center gap-2 text-sm text-gray-600">
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="rounded-md border border-gray-300 px-2 py-1 text-sm focus:border-black focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </label>
        </div>

        {filteredProducts.length === 0 ? (
          <p className="py-16 text-center text-sm text-gray-500">{emptyMessage}</p>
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
