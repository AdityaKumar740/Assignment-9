"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function getPageItems(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const items: Array<number | "ellipsis"> = [1];

  if (current > 3) {
    items.push("ellipsis");
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }

  if (current < total - 2) {
    items.push("ellipsis");
  }

  items.push(total);
  return items;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  disabled = false,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row"
      aria-label="Menu pagination"
    >
      <p className="text-sm font-semibold text-ink/55">
        Page {page} of {totalPages}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1 px-3"
          onClick={() => onPageChange(page - 1)}
          disabled={disabled || page <= 1}
        >
          <ChevronLeft size={15} />
          Previous
        </Button>

        {getPageItems(page, totalPages).map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className="px-1.5 text-sm font-bold text-ink/35"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              disabled={disabled}
              aria-current={item === page ? "page" : undefined}
              aria-label={`Go to page ${item}`}
              className={cn(
                "flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                item === page
                  ? "bg-red text-white shadow-[0_8px_18px_rgba(183,47,37,0.22)]"
                  : "border border-ink/10 bg-white text-ink/65 hover:border-orange hover:text-red",
              )}
            >
              {item}
            </button>
          ),
        )}

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1 px-3"
          onClick={() => onPageChange(page + 1)}
          disabled={disabled || page >= totalPages}
        >
          Next
          <ChevronRight size={15} />
        </Button>
      </div>
    </nav>
  );
}
