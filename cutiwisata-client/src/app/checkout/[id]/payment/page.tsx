"use client";

import { useEffect, useState, use, useCallback, Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fetchBookingByIdApi } from "@/services/booking.service";
import { PaymentCountdown } from "@/components/payment/PaymentCountdown";
import { PaymentProofForm } from "@/components/payment/PaymentProofForm";
import { Skeleton } from "@/components/ui/skeleton";
import { BankTransferCard } from "@/components/payment/BankTransferCard";
import { getBookingStatusMeta } from "@/utils/bookingStatus.util";

function PaymentContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [booking, setBooking] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadBooking = useCallback(async () => {
    try {
      setErrorMsg(null);
      const data = await fetchBookingByIdApi(id);
      setBooking(data);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal memuat pesanan.");
    }
  }, [id]);

  useEffect(() => {
    loadBooking();
  }, [loadBooking]);

  if (errorMsg) {
    return (
      <div className="max-w-xl mx-auto p-4">
        <Card className="rounded-2xl p-6 border-red-300 text-red-600 text-base">
          {errorMsg}
        </Card>
      </div>
    );
  }

  if (!booking) return <PaymentSkeleton />;

  const tenant = booking.roomType.property.tenant;
  const statusMeta = getBookingStatusMeta(booking.status);
  const latestProof = booking.paymentProofs?.[0];

  return (
    <div className="max-w-xl mx-auto p-4 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-sm text-slate-500">Kode Pesanan</p>
          <h1 className="text-xl font-bold tabular-nums">
            {booking.bookedNumber}
          </h1>
        </div>
        <Badge
          variant="outline"
          className={`text-sm px-3 py-1 rounded-full ${statusMeta.badgeClass}`}
        >
          {statusMeta.label}
        </Badge>
      </div>

      {booking.status === "WAITING_PAYMENT" && (
        <PaymentCountdown
          deadline={booking.paymentDeadline}
          onExpire={loadBooking}
        />
      )}

      <BankTransferCard
        bankName={tenant.bankName}
        accountNumber={tenant.bankAccountNumber}
        accountHolder={tenant.bankAccountHolder}
        totalPrice={booking.totalPrice}
      />

      {booking.status === "WAITING_PAYMENT" ? (
        <PaymentProofForm bookingId={booking.id} onUploaded={loadBooking} />
      ) : booking.status === "CANCELLED" ? (
        <Card className="rounded-2xl p-5 bg-red-50/80 dark:bg-red-950/40 border-red-200 space-y-2">
          <p className="text-base font-semibold text-red-800 dark:text-red-200">
            Pesanan Dibatalkan Otomatis
          </p>
          <p className="text-base text-red-700 dark:text-red-300">
            {booking.cancelReason ||
              "Batas waktu pembayaran 1 jam telah habis. Silakan buat reservasi baru."}
          </p>
        </Card>
      ) : (
        <Card className="rounded-2xl p-5 bg-teal-50/80 dark:bg-teal-950/40 border-teal-200 space-y-4">
          <p className="text-base font-medium text-teal-950 dark:text-teal-100">
            Bukti pembayaran sudah diterima dan sedang menunggu verifikasi dari
            pengelola properti.
          </p>
          {latestProof?.imageUrl && (
            <img
              src={latestProof.imageUrl}
              alt="Bukti Pembayaran Terkirim"
              className="max-h-64 w-full object-contain rounded-xl border bg-white dark:bg-slate-900 p-2"
            />
          )}
        </Card>
      )}
    </div>
  );
}

function PaymentSkeleton() {
  return (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      <Skeleton className="h-12 w-full rounded-2xl" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <Skeleton className="h-48 w-full rounded-2xl" />
    </div>
  );
}

export default function BookingPaymentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<PaymentSkeleton />}>
      <PaymentContent params={params} />
    </Suspense>
  );
}
