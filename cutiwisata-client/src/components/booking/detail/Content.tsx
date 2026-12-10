// cutiwisata-client/src/components/booking/BookingDetailContent.tsx
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  Building2,
  CalendarDays,
  Clock,
  FileText,
  Receipt,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fetchBookingByIdApi } from "@/services/booking.service";
import {
  getBookingStatusMeta,
  getPaymentTransactionMeta,
} from "@/utils/bookingStatus.util";
import { BookingDetailActions } from "./Actions";
import { BookingCheckinPass } from "./BookingCheckinPass";

export async function BookingDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const booking = await fetchBookingByIdApi(id);

  const roomType = booking.roomType;
  const property = roomType.property;
  const tenant = property.tenant;
  const bookingStatus = getBookingStatusMeta(booking.status);
  const transactionStatus = getPaymentTransactionMeta(booking);
  const latestProof = booking.paymentProofs?.[0];

  const baseTotal = Number(
    booking.roomTotal ?? Number(roomType.basePrice) * booking.nights,
  );
  const grandTotal = Number(booking.totalPrice);
  const peakAdjustment = Math.max(0, grandTotal - baseTotal);

  // Gunakan aturan khusus properti dari database jika ada, atau fallback aturan standar
  const propertyRules: string[] = property.rules
    ? String(property.rules)
        .split("\n")
        .map((r) => r.trim())
        .filter(Boolean)
    : [
        "Waktu Check-In mulai pukul 14:00 WIB dan Check-Out maksimal pukul 12:00 WIB.",
        "Wajib menunjukkan kartu identitas resmi (KTP/Paspor) yang sesuai dengan nama pemesan saat kedatangan.",
        "Dilarang merokok di dalam area kamar dan dilarang membawa hewan peliharaan tanpa izin pengelola.",
        "Kapasitas tamu tidak diperbolehkan melebihi batas maksimal unit kamar yang dipesan.",
      ];

  return (
    <div className="space-y-6">
      {/* Kartu 1: Identitas & Dual Status (Status Booking + Status Transaksi) */}
      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Kode Pesanan</p>
              <h1 className="text-2xl font-bold tabular-nums">
                {booking.bookedNumber}
              </h1>
              <p className="text-base text-muted-foreground flex items-center gap-2 pt-1">
                <Clock className="size-4 text-teal-600 shrink-0" />
                Tanggal Transaksi:{" "}
                <span className="font-medium text-foreground">
                  {format(new Date(booking.createdAt), "dd MMMM yyyy, HH:mm", {
                    locale: idLocale,
                  })}{" "}
                  WIB
                </span>
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Status Booking:
                </span>
                <Badge
                  variant="outline"
                  className={`text-sm px-3 py-1 rounded-full ${bookingStatus.badgeClass}`}
                >
                  {bookingStatus.label}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Status Transaksi:
                </span>
                <Badge
                  variant="outline"
                  className={`text-sm px-3 py-1 rounded-full ${transactionStatus.badgeClass}`}
                >
                  {transactionStatus.label}
                </Badge>
              </div>
            </div>
          </div>

          {(booking.status === "CONFIRMED" ||
            booking.status === "COMPLETED") && (
            <BookingCheckinPass booking={booking} />
          )}

          {booking.status === "CANCELLED" && booking.cancelReason && (
            <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 p-3.5 text-base text-red-800 dark:text-red-200">
              <strong>Alasan Pembatalan:</strong> {booking.cancelReason}
            </div>
          )}

          {/* Tombol Aksi: Lanjutkan Pembayaran, Chat Tenant, Cancel Booking */}
          <BookingDetailActions
            bookedNumber={booking.bookedNumber}
            status={booking.status}
            propertyName={property.name}
            tenantName={
              tenant.bankAccountHolder ||
              tenant.user?.name ||
              "Pengelola Properti"
            }
            tenantPhone={tenant.phoneNumber || tenant.phone}
          />
        </CardContent>
      </Card>

      {/* Kartu 2: Data Booking (Nama, Jadwal, Jumlah) */}
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Building2 className="size-5 text-teal-600" />
            Data Reservasi & Tamu
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              <User className="size-4" /> Nama Pemesan
            </p>
            <p className="font-semibold">
              {booking.user?.name || "Tamu Terdaftar"}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">
              Properti & Tipe Unit
            </p>
            <p className="font-semibold">{property.name}</p>
            <p className="text-muted-foreground">{roomType.name}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              <CalendarDays className="size-4" /> Tanggal Menginap
            </p>
            <p className="font-semibold">
              {format(new Date(booking.checkIn), "dd MMM yyyy", {
                locale: idLocale,
              })}{" "}
              –{" "}
              {format(new Date(booking.checkOut), "dd MMM yyyy", {
                locale: idLocale,
              })}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Users className="size-4" /> Jumlah Durasi & Tamu
            </p>
            <p className="font-semibold">
              {booking.nights} Malam • {booking.guestQty} Tamu
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Kartu 3: Rincian Nominal & Bukti Pembayaran */}
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Receipt className="size-5 text-teal-600" />
            Rincian Nominal Pembayaran
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-base tabular-nums">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Metode Pembayaran</span>
            <span className="font-medium">
              Transfer Bank Manual ({tenant.bankName})
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              Harga Dasar ({booking.nights} malam)
            </span>
            <span>Rp {baseTotal.toLocaleString("id-ID")}</span>
          </div>
          {peakAdjustment > 0 && (
            <div className="flex justify-between text-orange-700 dark:text-orange-300">
              <span>Penyesuaian Musim Ramai</span>
              <span>+ Rp {peakAdjustment.toLocaleString("id-ID")}</span>
            </div>
          )}
          <div className="border-t pt-3 flex justify-between text-xl font-bold text-teal-700 dark:text-teal-400">
            <span>Total Nominal</span>
            <span>Rp {grandTotal.toLocaleString("id-ID")}</span>
          </div>

          {latestProof?.imageUrl && (
            <div className="pt-4 border-t space-y-2">
              <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-teal-600" /> Bukti Transfer
                Terlampir
              </p>
              <img
                src={latestProof.imageUrl}
                alt="Bukti Pembayaran"
                className="max-h-64 w-full object-contain rounded-xl border bg-muted/30 p-2"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Kartu 4: Peraturan Properti */}
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="size-5 text-teal-600" />
            Peraturan Properti & Ketentuan Menginap
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2 text-base text-muted-foreground">
            {propertyRules.map((rule, index) => (
              <li key={index}>{rule}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
