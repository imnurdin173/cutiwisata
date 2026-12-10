"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  createReservationApi,
  fetchRoomCheckoutInfoApi,
} from "@/services/booking.service";
import { CheckoutSummaryCard } from "@/components/payment/CheckoutSummaryCard";

const DEFAULT_ROOM_ID = "77777777-7777-4777-8777-777777777777"; // ini test dummy

function CheckoutFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const roomTypeId = searchParams.get("roomTypeId") || DEFAULT_ROOM_ID;
  const [checkIn, setCheckIn] = useState(
    searchParams.get("checkIn") || "2026-12-22",
  );
  const [checkOut, setCheckOut] = useState(
    searchParams.get("checkOut") || "2026-12-24",
  );
  const [guestQty, setGuestQty] = useState(
    Number(searchParams.get("guests") || 2),
  );

  const [room, setRoom] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchRoomCheckoutInfoApi(roomTypeId)
      .then(setRoom)
      .catch((err) => setError(err.message));
  }, [roomTypeId]);

async function handleConfirmBooking(e: React.SubmitEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const booking = await createReservationApi({ roomTypeId, checkIn, checkOut, guestQty });
      const targetId = booking?.id || booking?.bookedNumber;
      const targetSlug = booking?.bookedNumber || booking?.id;
      if (!targetSlug) {
        throw new Error("ID pesanan tidak ditemukan");
      }
      router.push(`/bookings/checkout/${targetSlug}/payment`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal membuat reservasi.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!room && !error)
    return <Skeleton className="max-w-3xl mx-auto h-96 rounded-2xl mt-6" />;
  if (error && !room)
    return (
      <div className="max-w-xl mx-auto p-6 text-red-600 text-base">{error}</div>
    );

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {process.env.NEXT_PUBLIC_USE_MOCK_AUTH === "true" && (
        <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-2.5 text-sm text-amber-900">
          Mode Pengembangan: Login simulasi sebagai{" "}
          <strong>Budi Santoso (Verified User)</strong>
        </div>
      )}

      <h1 className="text-2xl font-bold">Konfirmasi Reservasi</h1>

      <form
        onSubmit={handleConfirmBooking}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg">Detail Menginap & Tamu</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="checkIn" className="text-base">
                Tanggal Check-In
              </Label>
              <Input
                id="checkIn"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="h-12 text-base rounded-xl"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkOut" className="text-base">
                Tanggal Check-Out
              </Label>
              <Input
                id="checkOut"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="h-12 text-base rounded-xl"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="guestQty" className="text-base">
                Jumlah Tamu (Maksimal {room.capacity} orang)
              </Label>
              <Input
                id="guestQty"
                type="number"
                min={1}
                max={room.capacity}
                value={guestQty}
                onChange={(e) => setGuestQty(Number(e.target.value))}
                className="h-12 text-base rounded-xl"
                required
              />
            </div>

            {error && (
              <p className="text-base font-medium text-red-600">{error}</p>
            )}

            <Button
              type="submit"
              disabled={submitting}
              className="w-full h-12 text-base font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-xl"
            >
              {submitting ? "Memproses Pesanan..." : "Lanjut ke Pembayaran"}
            </Button>
          </CardContent>
        </Card>

        <CheckoutSummaryCard
          room={room}
          checkIn={checkIn}
          checkOut={checkOut}
          guestQty={guestQty}
        />
      </form>
    </div>
  );
}

export default function BookingCheckoutPage() {
  return (
    <Suspense
      fallback={
        <Skeleton className="max-w-3xl mx-auto h-96 rounded-2xl mt-6" />
      }
    >
      <CheckoutFormContent />
    </Suspense>
  );
}
