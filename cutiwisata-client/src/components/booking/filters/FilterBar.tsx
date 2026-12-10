// cutiwisata-client/src/components/booking/BookingFilterToolbar.tsx
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { format, parseISO } from "date-fns";
import { Search } from "lucide-react";
import { DateRange } from "react-day-picker";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookingDateRangeFilter } from "./dateRange";

const STATUS_TABS = [
  { value: "ALL", label: "Semua" },
  { value: "WAITING_PAYMENT", label: "Menunggu Bayar" },
  { value: "WAITING_CONFIRMATION", label: "Menunggu Konfirmasi" },
  { value: "CONFIRMED", label: "Dikonfirmasi" },
  { value: "CANCELLED", label: "Dibatalkan" },
];

export function BookingFilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeStatus = searchParams.get("status") || "ALL";
  const initialSearch = searchParams.get("search") || "";
  const startParam = searchParams.get("startDate");
  const endParam = searchParams.get("endDate");

  const [searchText, setSearchText] = useState(initialSearch);

  const currentRange: DateRange | undefined = startParam
    ? { from: parseISO(startParam), to: endParam ? parseISO(endParam) : parseISO(startParam) }
    : undefined;

  function updateQuery(updates: Record<string, string | undefined>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, val]) => {
      if (val && val !== "ALL") params.set(key, val);
      else params.delete(key);
    });
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchText !== initialSearch) {
        updateQuery({ search: searchText.trim() || undefined });
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [searchText]);

  function handleApplyDateRange(range: DateRange | undefined) {
    if (!range?.from) {
      updateQuery({ startDate: undefined, endDate: undefined });
      return;
    }
    const startStr = format(range.from, "yyyy-MM-dd");
    const endStr = range.to ? format(range.to, "yyyy-MM-dd") : startStr;
    updateQuery({ startDate: startStr, endDate: endStr });
  }

  return (
    <div className="space-y-4 mb-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="size-4 text-muted-foreground absolute left-3 top-3" />
          <Input
            placeholder="Cari data pesanan"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="h-9 pl-11 text-sm rounded-xl"
          />
        </div>
        <BookingDateRangeFilter value={currentRange} onApply={handleApplyDateRange} />
      </div>

      <div className="flex flex-wrap gap-1">
        {STATUS_TABS.map((tab) => (
          <Button
            key={tab.value}
            type="button"
            variant={activeStatus === tab.value ? "default" : "outline"}
            onClick={() => updateQuery({ status: tab.value })}
            className={`h-8 px-4 text-xs rounded-xl ${
              activeStatus === tab.value ? "bg-teal-600 hover:bg-teal-700 text-white" : ""
            }`}
          >
            {tab.label}
          </Button>
        ))}
      </div>
    </div>
  );
}