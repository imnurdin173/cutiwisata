export type BookingStatusKey = "WAITING_PAYMENT" | "WAITING_CONFIRMATION" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  
const STATUS_META: Record<
  BookingStatusKey,
  { label: string; badgeClass: string }
> = {
  WAITING_PAYMENT: {
    label: "Menunggu Pembayaran",
    badgeClass:
      "bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-950 dark:text-orange-200",
  },
  WAITING_CONFIRMATION: {
    label: "Menunggu Konfirmasi",
    badgeClass:
      "bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950 dark:text-teal-200",
  },
  CONFIRMED: {
    label: "Pesanan Dikonfirmasi",
    badgeClass:
      "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200",
  },
  COMPLETED: {
    label: "Selesai",
    badgeClass:
      "bg-slate-100 text-slate-900 border-slate-300 dark:bg-slate-800 dark:text-slate-200",
  },
  CANCELLED: {
    label: "Dibatalkan",
    badgeClass:
      "bg-red-100 text-red-900 border-red-300 dark:bg-red-950 dark:text-red-200",
  },
};

export function getBookingStatusMeta(status: string) {
  return (
    STATUS_META[status as BookingStatusKey] ?? {
      label: status,
      badgeClass: "bg-slate-100 text-slate-800",
    }
  );
}

export function getPaymentTransactionMeta(booking: any) {
  const latestProof = booking.paymentProofs?.[0];

  if (booking.status === "CANCELLED") {
    return {
      label: "Transaksi Dibatalkan",
      badgeClass: "bg-red-100 text-red-900 border-red-300 dark:bg-red-950 dark:text-red-200",
    };
  }
  if (booking.status === "WAITING_PAYMENT") {
    return {
      label: latestProof?.status === "REJECTED" ? "Bukti Ditolak — Perlu Unggah Ulang" : "Belum Dibayar",
      badgeClass: "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-200",
    };
  }
  if (booking.status === "WAITING_CONFIRMATION") {
    return {
      label: "Menunggu Verifikasi Bukti Bayar",
      badgeClass: "bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950 dark:text-sky-200",
    };
  }
  return {
    label: "Pembayaran Lunas / Terverifikasi",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200",
  };
}