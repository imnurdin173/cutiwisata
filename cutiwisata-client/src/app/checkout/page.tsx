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
  fetchCurrentUserApi,
  fetchRoomCheckoutInfoApi,
} from "@/services/booking.service";
import { CheckoutSummaryCard } from "@/components/payment/CheckoutSummaryCard";

const DEFAULT_ROOM_ID = "77777777-7777-4777-8777-777777777777"; // ini fallback dummy tiati

interface AuthUser {
  id?: string;
  userId?: string;
  name?: string;
  email: string;
  role: string;
  isVerified: boolean;
}

function CheckoutFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const roomTypeId = searchParams.get("roomTypeId") || DEFAULT_ROOM_ID;
  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [guestQty, setGuestQty] = useState<number>(
    Number(searchParams.get("guests") || 1),
  );

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [room, setRoom] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    async function verifySessionAndLoadRoom() {
      try {
        const user = await fetchCurrentUserApi();
        if (!active) return;

        if (!user) {
          const currentUrl = `${window.location.pathname}${window.location.search}`;
          router.replace(`/login?redirect=${encodeURIComponent(currentUrl)}`);
          return;
        }

        setCurrentUser(user);

        if (user.role !== "USER") {
          setError(
            "Hanya akun pengguna (tamu) yang dapat melakukan reservasi kamar.",
          );
          setAuthLoading(false);
          return;
        }

        const roomData = await fetchRoomCheckoutInfoApi(roomTypeId);
        if (active) setRoom(roomData);
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Gagal memuat data reservasi.",
          );
        }
      } finally {
        if (active) setAuthLoading(false);
      }
    }

    verifySessionAndLoadRoom();
    return () => {
      active = false;
    };
  }, [roomTypeId, router]);

  async function handleConfirmBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!currentUser?.isVerified) {
      setError(
        "Akun Anda belum terverifikasi. Silakan verifikasi email terlebih dahulu.",
      );
      return;
    }

    if (!checkIn || !checkOut) {
      setError("Silakan pilih tanggal check-in dan check-out.");
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createReservationApi({
        roomTypeId,
        checkIn,
        checkOut,
        guestQty,
      });

      const targetSlug = booking?.bookedNumber || booking?.id;
      if (!targetSlug) {
        throw new Error("Kode pesanan tidak ditemukan pada respons server.");
      }

      router.push(`/bookings/checkout/${targetSlug}/payment`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal membuat reservasi.");
    } finally {
      setSubmitting(false);
    }
  }

  if (authLoading || (!room && !error)) {
    return <Skeleton className="max-w-3xl mx-auto h-96 rounded-2xl mt-6" />;
  }

  if (error && !room) {
    return (
      <div className="max-w-xl mx-auto p-6 text-red-600 text-base">{error}</div>
    );
  }

  const isUnverified = currentUser && !currentUser.isVerified;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Konfirmasi Reservasi</h1>
        {currentUser && (
          <p className="text-sm text-muted-foreground">
            Pemesan:{" "}
            <strong className="text-foreground">
              {currentUser.name || currentUser.email}
            </strong>
          </p>
        )}
      </div>

      {isUnverified && (
        <div className="rounded-xl bg-red-50 border border-red-300 px-4 py-3 text-base text-red-900">
          Akun Anda (<strong>{currentUser.email}</strong>) belum terverifikasi.
          Silakan cek kotak masuk email Anda untuk melakukan verifikasi sebelum
          membuat reservasi.
        </div>
      )}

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
              disabled={submitting || Boolean(isUnverified)}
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
