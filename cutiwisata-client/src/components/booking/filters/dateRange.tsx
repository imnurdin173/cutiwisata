"use client";

import { useState } from "react";
import { format, subDays } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { Calendar as CalendarIcon, X } from "lucide-react";
import { DateRange } from "react-day-picker";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";

type PresetKey = "CUSTOM" | "LAST_30" | "LAST_60";

interface BookingDateRangeFilterProps {
  value?: DateRange;
  onApply: (range: DateRange | undefined) => void;
}

const PRESETS: { key: PresetKey; label: string }[] = [
  { key: "CUSTOM", label: "Pilih Tanggal Sendiri" },
  { key: "LAST_30", label: "30 Hari Terakhir" },
  { key: "LAST_60", label: "60 Hari Terakhir" },
];

export function BookingDateRangeFilter({ value, onApply }: BookingDateRangeFilterProps) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<PresetKey>("CUSTOM");
  const [draftRange, setDraftRange] = useState<DateRange | undefined>(value);

  const today = new Date();
  const defaultMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);

  function handleSelectPreset(key: PresetKey) {
    setPreset(key);
    if (key === "LAST_30") {
      setDraftRange({ from: subDays(today, 29), to: today });
    } else if (key === "LAST_60") {
      setDraftRange({ from: subDays(today, 59), to: today });
    } else {
      setDraftRange(undefined);
    }
  }

  function handleConfirm() {
    onApply(draftRange);
    setOpen(false);
  }

  function handleClear() {
    setPreset("CUSTOM");
    setDraftRange(undefined);
    onApply(undefined);
  }

  const triggerLabel = value?.from
    ? value.to
      ? `${format(value.from, "dd MMM yyyy", { locale: idLocale })} - ${format(value.to, "dd MMM yyyy", { locale: idLocale })}`
      : format(value.from, "dd MMM yyyy", { locale: idLocale })
    : "Pilih Tanggal Transaksi";

  return (
    <div className="flex items-center gap-1.5">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          type="button"
          className={`inline-flex items-center justify-between gap-2.5 h-9 px-4 rounded-xl border bg-background text-xs font-normal min-w-60 transition hover:bg-accent ${
            open || value?.from
              ? "border-teal-600 text-foreground"
              : "border-input text-muted-foreground"
          }`}
        >
          <span className="flex items-center gap-2.5 truncate">
            <CalendarIcon className="size-5 text-muted-foreground shrink-0" />
            <span className="truncate">{triggerLabel}</span>
          </span>
        </PopoverTrigger>

        <PopoverContent align="end" className="w-auto p-0 rounded-2xl shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Panel Kiri: Preset Rentang Waktu */}
            <div className="w-full md:w-56 border-b md:border-b-0 md:border-r py-4 bg-background">
              <p className="px-5 pb-3 text-base font-bold">Rentang Waktu</p>
              <div className="flex flex-col">
                {PRESETS.map((item) => {
                  const isActive = preset === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleSelectPreset(item.key)}
                      className={`relative text-left px-5 py-3 text-base transition ${
                        isActive
                          ? "font-semibold text-teal-600 bg-teal-50/50 dark:bg-teal-950/30"
                          : "text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-teal-600" />
                      )}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Panel Kanan: Kalender 2 Bulan */}
            <div className="p-4 flex flex-col justify-between bg-background">
              <Calendar
                mode="range"
                selected={draftRange}
                onSelect={(range) => {
                  setPreset("CUSTOM");
                  setDraftRange(range);
                }}
                numberOfMonths={2}
                defaultMonth={defaultMonth}
                weekStartsOn={1}
                disabled={{ after: today }}
                modifiers={{ sunday: (date) => date.getDay() === 0 }}
                modifiersClassNames={{ sunday: "text-red-500 font-medium" }}
              />

              <div className="flex items-center justify-end gap-2 pt-3 border-t">
                {draftRange?.from && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setPreset("CUSTOM");
                      setDraftRange(undefined);
                    }}
                    className="h-11 px-4 text-base rounded-xl"
                  >
                    Reset
                  </Button>
                )}
                <Button
                  type="button"
                  disabled={!draftRange?.from}
                  onClick={handleConfirm}
                  className="h-11 px-6 text-base font-semibold rounded-xl bg-teal-600 hover:bg-teal-700 text-white"
                >
                  Terapkan
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {value?.from && (
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleClear}
          aria-label="Hapus filter tanggal"
          className="h-12 w-12 rounded-xl shrink-0"
        >
          <X className="size-5" />
        </Button>
      )}
    </div>
  );
}