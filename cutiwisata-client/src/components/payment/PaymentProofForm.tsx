"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { Button } from "../ui/button";
import { uploadPaymentProofApi } from "@/services/booking.service";

export function PaymentProofForm({
  bookingId,
  onUploaded,
}: {
  bookingId: string;
  onUploaded: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function onSelectFile(selected?: File) {
    if (!selected) return;
    if (selected.size > 2 * 1024 * 1024)
      return setError("Ukuran foto maksimal 2MB");
    setError(null);
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  async function onSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    if (!file)
      return setError("Silakan pilih foto bukti transfer terlebih dahulu");
    setSubmitting(true);
    try {
      await uploadPaymentProofApi(bookingId, file);
      onUploaded();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal mengunggah bukti");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 cursor-pointer hover:border-teal-600 transition">
        {preview ? (
          <img
            src={preview}
            alt="Prantinjau Bukti Transfer"
            className="max-h-60 rounded-xl object-contain"
          />
        ) : (
          <div className="text-center space-y-2">
            <UploadCloud className="size-10 mx-auto text-teal-600" />
            <p className="text-base font-semibold">Pilih Foto Bukti Transfer</p>
            <p className="text-sm text-slate-500">
              JPG, PNG, atau WEBP (Maksimal 2MB)
            </p>
          </div>
        )}
        <input
          type="file"
          accept="image/jpeg, image/png, image/webp"
          className="hidden"
          onChange={(e) => onSelectFile(e.target.files?.[0])}
        />
      </label>

      {error && <p className="text-base font-medium text-red-600">{error}</p>}

      <Button
        type="submit"
        disabled={!file || submitting}
        className="w-full h-12 text-base font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-xl"
      >
        {submitting ? "Mengirim Bukti ..." : "Kirim Bukti Pembayaran"}
      </Button>
    </form>
  );
}
