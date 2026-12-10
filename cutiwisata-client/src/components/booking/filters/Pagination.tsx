"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface BookingPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
}

export function BookingPagination({
  currentPage,
  totalPages,
  totalItems,
}: BookingPaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  function buildPageHref(targetPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    if (targetPage <= 1) params.delete("page");
    else params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  const pages: (number | "ellipsis")[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "ellipsis") {
      pages.push("ellipsis");
    }
  }

  return (
    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-xs text-muted-foreground">
        Halaman{" "}
        <span className="font-semibold text-foreground">{currentPage}</span>{" "}
        dari <span className="font-semibold text-foreground">{totalPages}</span>{" "}
        ({totalItems} pesanan)
      </p>

      <Pagination className="w-auto mx-0">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={buildPageHref(Math.max(1, currentPage - 1))}
              aria-disabled={currentPage <= 1}
              className={`h-8 px-3 text-xs rounded-xl ${
                currentPage <= 1 ? "pointer-events-none opacity-50" : ""
              }`}
            />
          </PaginationItem>

          {pages.map((p, idx) =>
            p === "ellipsis" ? (
              <PaginationItem key={`ellipsis-${idx}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={p}>
                <PaginationLink
                  href={buildPageHref(p)}
                  isActive={p === currentPage}
                  className={`h-8 w-8 text-xs rounded-full ${
                    p === currentPage
                      ? "bg-teal-600 text-white border-teal-600 hover:bg-teal-700 hover:text-white"
                      : ""
                  }`}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ),
          )}

          <PaginationItem>
            <PaginationNext
              href={buildPageHref(Math.min(totalPages, currentPage + 1))}
              aria-disabled={currentPage >= totalPages}
              className={`h-8 px-3 text-xs rounded-xl ${
                currentPage >= totalPages
                  ? "pointer-events-none opacity-50"
                  : ""
              }`}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
