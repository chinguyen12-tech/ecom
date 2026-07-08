import { Search } from "lucide-react";

export interface SearchBarProps {
  placeholder?: string;
}

export default function SearchBar({ placeholder = "Search products..." }: SearchBarProps) {
  return (
    <form action="/search" className="relative w-full">
      <Search
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-hint)]"
      />
      <input
        type="search"
        name="q"
        placeholder={placeholder}
        className="w-full rounded-md border border-[var(--border-default)] py-2 pl-9 pr-3 [font:var(--t-body-default-regular)] focus:border-[var(--color-primary)] focus:outline-none"
      />
      <button type="submit" className="sr-only">
        Search
      </button>
    </form>
  );
}
