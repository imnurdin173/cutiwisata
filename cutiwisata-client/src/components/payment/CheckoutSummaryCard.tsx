"use client";

import { differenceInCalendarDays, eachDayOfInterval, isSameDay, isWithinInterval, subDays } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CheckoutSummaryProps {
  room: any;
  checkIn: string;
  checkOut: string;
  guestQty: number;
}

export function CheckoutSummaryCard({ room, checkIn, checkOut, guestQty }: CheckoutSummaryProps) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.max(0, differenceInCalendarDays(end, start));
  const basePrice = Number(room.basePrice);

  const peakAdjustment =
    nights > 0
      ? eachDayOfInterval({ start, end: subDays(end, 1) }).reduce((acc, day) => {
          const rate = room.peakSeasonRates?.find((r: any) => {
            const inRange = isWithinInterval(day, { start: new Date(r.startDate), end: new Date(r.endDate) });
            if (!inRange) return false;
            return r.scope === "ALL_DATES" || r.dates?.some((d: any) => isSameDay(new Date(d.date), day));
          });
          if (!rate) return acc;
          const val = Number(rate.value);
          return acc + (rate.adjustmentType === "PERCENTAGE" ? (basePrice * val) / 100 : val);
        }, 0)
      : 0;

  const baseTotal = basePrice * nights;
  const grandTotal = baseTotal + peakAdjustment;

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg">Ringkasan Pesanan</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-base">
        <div>
          <p className="font-bold text-lg">{room.property.name}</p>
          <p className="text-slate-600 dark:text-slate-300">{room.name}</p>
          <p className="text-sm text-slate-500 mt-1">
            {nights} Malam • {guestQty} Tamu
          </p>
        </div>

        <div className="border-t pt-3 space-y-2 tabular-nums">
          <div className="flex justify-between">
            <span>Harga Dasar ({nights} malam)</span>
            <span>Rp {baseTotal.toLocaleString("id-ID")}</span>
          </div>
          {peakAdjustment > 0 && (
            <div className="flex justify-between text-orange-700 dark:text-orange-300">
              <span>Penyesuaian Musim Ramai</span>
              <span>+ Rp {peakAdjustment.toLocaleString("id-ID")}</span>
            </div>
          )}
          <div className="border-t pt-3 flex justify-between text-xl font-bold text-teal-700 dark:text-teal-400">
            <span>Total Bayar</span>
            <span>Rp {grandTotal.toLocaleString("id-ID")}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
