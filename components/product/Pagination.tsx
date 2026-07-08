import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath?: string;
}

function getPageNumbers(current: number, total: number): (number | "...")[] {
  const pages: (number | "...")[] = [];
  const range = 1;

  for (let page = 1; page <= total; page++) {
    const withinRange = page >= current - range && page <= current + range;
    if (page === 1 || page === total || withinRange) {
      pages.push(page);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return pages;
}

export default function Pagination({ currentPage, totalPages, basePath = "" }: PaginationProps) {
  const pages = getPageNumbers(currentPage, totalPages);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  return (
    <nav className="flex items-center justify-center gap-1" aria-label="Pagination">
      <Link
        href={`${basePath}?page=${Math.max(1, currentPage - 1)}`}
        aria-label="Previous page"
        aria-disabled={isFirstPage}
        tabIndex={isFirstPage ? -1 : undefined}
        className={`flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-hint)] ${
          isFirstPage ? "pointer-events-none opacity-40" : "hover:bg-[var(--bg-pressed)]"
        }`}
      >
        <ChevronLeft size={16} />
      </Link>

      {pages.map((page, index) =>
        page === "..." ? (
          <span key={`ellipsis-${index}`} className="px-2 [font:var(--t-description-default-regular)] text-[var(--text-hint)]">
            …
          </span>
        ) : (
          <Link
            key={page}
            href={`${basePath}?page=${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={`flex h-8 w-8 items-center justify-center rounded-md [font:var(--t-action-s-bold)] ${
              page === currentPage ? "bg-[var(--color-primary)] text-white" : "text-[var(--text-default)] hover:bg-[var(--bg-pressed)]"
            }`}
          >
            {page}
          </Link>
        )
      )}

      <Link
        href={`${basePath}?page=${Math.min(totalPages, currentPage + 1)}`}
        aria-label="Next page"
        aria-disabled={isLastPage}
        tabIndex={isLastPage ? -1 : undefined}
        className={`flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-hint)] ${
          isLastPage ? "pointer-events-none opacity-40" : "hover:bg-[var(--bg-pressed)]"
        }`}
      >
        <ChevronRight size={16} />
      </Link>
    </nav>
  );
}
