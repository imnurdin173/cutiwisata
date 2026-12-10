// cutiwisata-client/src/components/booking/BookingDetailActions.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreditCard, MessageCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cancelBookingApi } from "@/services/booking.service";

interface BookingDetailActionsProps {
  bookedNumber: string;
  status: string;
  propertyName: string;
  tenantName: string;
  tenantPhone?: string | null;
}

export function BookingDetailActions({
  bookedNumber,
  status,
  propertyName,
  tenantName,
  tenantPhone,
}: BookingDetailActionsProps) {
  const router = useRouter();
  const [cancelling, setCancelling] = useState(false);

  const isWaitingPayment = status === "WAITING_PAYMENT";

  const cleanPhone = (tenantPhone || "").replace(/[^0-9]/g, "");
  const waPhone = cleanPhone.startsWith("0")
    ? `62${cleanPhone.slice(1)}`
    : cleanPhone || "6281200000000";

  const chatMessage = encodeURIComponent(
    `Halo ${tenantName} (${propertyName}), saya ingin menanyakan pesanan CutiWisata saya dengan kode *${bookedNumber}*.`
  );
  const chatHref = `https://wa.me/${waPhone}?text=${chatMessage}`;

  async function handleCancelBooking() {
    const confirmed = window.confirm(
      `Apakah Anda yakin ingin membatalkan pesanan ${bookedNumber}? Tindakan ini tidak dapat dibatalkan.`
    );
    if (!confirmed) return;

    setCancelling(true);
    try {
      await cancelBookingApi(bookedNumber);
      router.refresh();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Gagal membatalkan pesanan.");
    } finally {
      setCancelling(false);
    }
  }

  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
      {isWaitingPayment && (
        <Link
          href={`/bookings/${bookedNumber}/payment`}
          className="inline-flex items-center justify-center gap-2 h-12 px-6 text-base font-semibold rounded-xl bg-teal-600 hover:bg-teal-700 text-white transition flex-1 sm:flex-initial"
        >
          <CreditCard className="size-5" />
          Lanjutkan Pembayaran
        </Link>
      )}

      <a
        href={chatHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 h-12 px-5 text-base font-medium rounded-xl border border-teal-600 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition"
      >
        <MessageCircle className="size-5" />
        Chat Pengelola
      </a>

      {isWaitingPayment && (
        <Button
          type="button"
          variant="outline"
          disabled={cancelling}
          onClick={handleCancelBooking}
          className="h-12 px-5 text-base font-medium rounded-xl text-red-600 border-red-200 hover:bg-red-50 dark:hover:bg-red-950/40"
        >
          <XCircle className="size-5 mr-2" />
          {cancelling ? "Membatalkan..." : "Batalkan Booking"}
        </Button>
      )}
    </div>
  );
}