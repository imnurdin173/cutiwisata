// cutiwisata-client/src/components/booking/BookingHistoryCard.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { CalendarDays, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cancelBookingApi } from "@/services/booking.service";
import { getBookingStatusMeta } from "@/utils/bookingStatus.util";

export function BookingHistoryCard({ booking }: { booking: any }) {
  const router = useRouter();
  const [cancelling, setCancelling] = useState(false);

  const statusMeta = getBookingStatusMeta(booking.status);
  const property = booking.roomType.property;
  const isWaitingPayment = booking.status === "WAITING_PAYMENT";

  async function handleCancel() {
    if (!window.confirm(`Batalkan pesanan ${booking.bookedNumber}?`)) return;
    setCancelling(true);
    try {
      await cancelBookingApi(booking.bookedNumber);
      router.refresh();
    } finally {
      setCancelling(false);
    }
  }

  return (
    <Card className="rounded-2xl overflow-hidden">
      <CardContent className="px-5 py-2 space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground tabular-nums">
              {booking.bookedNumber}
            </p>
            <Link
              href={`/bookings/${booking.bookedNumber}`}
              className="text-teal-600"
            >
              <h2 className="text-md font-bold">{property.name}</h2>
            </Link>
            <p className="text-xs text-muted-foreground">
              {booking.roomType.name}
            </p>
          </div>
          <Badge
            variant="outline"
            className={`text-xs p-3 rounded-full ${statusMeta.badgeClass}`}
          >
            {statusMeta.label}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground border-b py-3">
          <span className="flex items-center gap-2">
            <CalendarDays className="size-5 text-teal-600" />
            {format(new Date(booking.checkIn), "dd MMM yyyy", {
              locale: idLocale,
            })}{" "}
            –{" "}
            {format(new Date(booking.checkOut), "dd MMM yyyy", {
              locale: idLocale,
            })}{" "}
            ({booking.nights} malam)
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
          <div>
            <p className="text-xs text-muted-foreground">Total Pembayaran</p>
            <p className="text-md font-bold text-teal-700 dark:text-teal-400 tabular-nums">
              Rp {Number(booking.totalPrice).toLocaleString("id-ID")}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href={`/bookings/${booking.bookedNumber}`}
              className="inline-flex items-center justify-center h-9 px-4 text-xs font-medium rounded-xl border border-input bg-background hover:bg-accent transition"
            >
              Lihat Detail
            </Link>

            {isWaitingPayment && (
              <Link
                href={`/checkout/${booking.bookedNumber}/payment`}
                className="inline-flex items-center justify-center h-9 px-5 text-xs font-semibold rounded-xl bg-teal-600 hover:bg-teal-700 text-white transition"
              >
                Bayar Sekarang
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
