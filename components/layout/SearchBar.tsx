import { Search } from "lucide-react";

export interface SearchBarProps {
  placeholder?: string;
}

export default function SearchBar({ placeholder = "Search products..." }: SearchBarProps) {
  return (
    <form action="/search" className="relative w-full">
      <Search
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <input
        type="search"
        name="q"
        placeholder={placeholder}
        className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-black focus:outline-none"
      />
      <button type="submit" className="sr-only">
        Search
      </button>
    </form>
  );
}
