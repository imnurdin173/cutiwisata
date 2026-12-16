// cutiwisata-client/src/components/booking/BookingCheckinPassCard.tsx
"use client";

import { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  CheckCircle2,
  Download,
  Printer,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface BookingCheckinPassCardProps {
  booking: any;
}

// Logo vektor CutiWisata (ikon lokasi/penginapan warna Teal) dalam format Data URL
// Aman di-render di Canvas & tidak terkena blokir CORS saat di-download sebagai PNG
const CUTIWISATA_LOGO_DATA_URI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="22" fill="#0d9488"/>
      <path d="M48 20c-12.15 0-22 9.85-22 22 0 15.6 22 34 22 34s22-18.4 22-34c0-12.15-9.85-22-22-22z" fill="#ffffff"/>
      <path d="M48 31l-11 9h3v10h16V40h3l-11-9z" fill="#0d9488"/>
    </svg>
  `);

export function BookingCheckinPass({ booking }: BookingCheckinPassCardProps) {
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  const property = booking.roomType.property;
  const guestName = booking.user?.name || "Tamu Terdaftar";

  const qrPayload = JSON.stringify({
    app: "CUTIWISATA_CHECKIN",
    bookingId: booking.id,
    bookedNumber: booking.bookedNumber,
    guestName,
    checkIn: booking.checkIn,
  });

  function handleDownloadQr() {
    const canvas = qrWrapperRef.current?.querySelector("canvas");
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `E-Pass-CutiWisata-${booking.bookedNumber}.png`;
    link.click();
  }

  return (
    <Card
      id="checkin-invoice"
      className="rounded-2xl border-2 border-teal-600/40 bg-gradient-to-b from-teal-50/60 to-background dark:from-teal-950/30 dark:to-background overflow-hidden shadow-sm"
    >
      <CardHeader className="border-b bg-teal-600 text-white px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <QrCode className="size-5" />
            E-Invoice & Pass Check-In Resmi
          </CardTitle>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
            <CheckCircle2 className="size-4" />
            LUNAS & TERKONFIRMASI
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Kolom Kiri: Kartu Visual QR Code dengan Logo CutiWisata */}
          <div
            ref={qrWrapperRef}
            className="relative flex flex-col items-center justify-center p-4 rounded-2xl bg-white border-2 border-teal-200 shadow-md shrink-0"
          >
            {/* Header Brand Mini di Atas QR */}
            <div className="flex items-center gap-1.5 pb-2.5 mb-2 border-b border-dashed border-slate-200 w-full justify-center">
              <span className="size-2.5 rounded-full bg-teal-600" />
              <span className="text-xs font-extrabold tracking-widest uppercase text-teal-700">
                CUTIWISATA E-PASS
              </span>
            </div>

            {/* QR Code Canvas dengan Warna Teal Gelap & Logo di Tengah */}
            <div className="p-1.5 rounded-xl bg-teal-50/40">
              <QRCodeCanvas
                value={qrPayload}
                size={196}
                level="H"
                fgColor="#0f766e"
                bgColor="#ffffff"
                includeMargin
                imageSettings={{
                  //   src: CUTIWISATA_LOGO_DATA_URI,
                  src: "/favicon-teal-2.png",
                  height: 44,
                  width: 44,
                  excavate: true,
                }}
              />
            </div>

            {/* Kode Booking di Bawah QR */}
            <div className="mt-2.5 px-3 py-1 rounded-lg bg-teal-50 border border-teal-200 text-center w-full">
              <p className="text-xs text-teal-700 font-medium">Kode Check-In</p>
              <p className="text-sm font-bold tracking-wider text-slate-900 tabular-nums">
                {booking.bookedNumber}
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Ringkasan Struk Transaksi */}
          <div className="flex-1 w-full space-y-3 text-base">
            <div>
              <p className="text-sm text-muted-foreground">
                Nama Tamu / Pemesan
              </p>
              <p className="text-lg font-bold">{guestName}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Properti & Tipe Unit
              </p>
              <p className="font-semibold">
                {property.name} — {booking.roomType.name}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl bg-muted/40 p-2.5 border">
                <p className="text-xs text-muted-foreground">Check-In</p>
                <p className="font-semibold">
                  {format(new Date(booking.checkIn), "dd MMM yyyy", {
                    locale: idLocale,
                  })}
                </p>
              </div>
              <div className="rounded-xl bg-muted/40 p-2.5 border">
                <p className="text-xs text-muted-foreground">Check-Out</p>
                <p className="font-semibold">
                  {format(new Date(booking.checkOut), "dd MMM yyyy", {
                    locale: idLocale,
                  })}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t flex items-center justify-between">
              <span className="text-muted-foreground">
                Total Dibayar ({booking.nights} malam)
              </span>
              <span className="text-xl font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                Rp {Number(booking.totalPrice).toLocaleString("id-ID")}
              </span>
            </div>
          </div>
        </div>

        {/* Instruksi & Tombol Aksi */}
        <div className="flex items-start gap-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200/70 p-3.5 text-sm text-teal-950 dark:text-teal-100">
          <ShieldCheck className="size-5 text-teal-600 shrink-0 mt-0.5" />
          <p>
            Tunjukkan QR Code <strong>CutiWisata E-Pass</strong> ini kepada
            resepsionis atau pengelola saat tiba di{" "}
            <strong>{property.name}</strong> untuk verifikasi check-in otomatis.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 print:hidden">
          <Button
            type="button"
            onClick={handleDownloadQr}
            className="h-11 px-5 text-base font-semibold rounded-xl bg-teal-600 hover:bg-teal-700 text-white"
          >
            <Download className="size-5 mr-2" />
            Simpan QR Code
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
            className="h-11 px-5 text-base font-medium rounded-xl"
          >
            <Printer className="size-5 mr-2" />
            Cetak E-Invoice
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
