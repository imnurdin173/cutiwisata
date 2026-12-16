"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getErrorMessage } from "@/lib/axios";
import { getMeApi } from "@/services/auth.service";
import { requestChangeEmailApi } from "@/services/profile.service";
import type { AuthUser } from "@/types/auth";
import { changeEmailSchema, type ChangeEmailForm as FormValues } from "@/validations/profile.schema";

export function ChangeEmailForm() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(changeEmailSchema),
  });

  useEffect(() => {
    getMeApi()
      .then(setUser)
      .catch((err) => setStatus({ type: "err", text: getErrorMessage(err) }));
  }, []);

  const onSubmit = async (values: FormValues) => {
    setStatus(null);
    try {
      const updated = await requestChangeEmailApi(values);
      setUser(updated);
      reset();
      setStatus({ type: "ok", text: "Link verifikasi telah dikirim ke email baru kamu. Silakan cek inbox untuk mengaktifkan kembali akunmu" });
    } catch (err) {
      setStatus({ type: "err", text: getErrorMessage(err) });
    }
  };

  if (!user && !status) return <div className="rounded-xl bg-white p-6 text-sm text-slate-500 shadow-sm">Memuat ...</div>;
  if (user?.authProvider === "GOOGLE") {
    return <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-800 shadow-sm">Akun kamu terdaftar melalui Google, sehingga alamat email tidak dapat diubah.</div>;
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-800">Ubah Alamat Email</h1>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${user?.isVerified ? "bg-teal-50 text-teal-700" : "bg-amber-50 text-amber-700"}`}>{user?.isVerified ? "Terverifikasi" : "Menunggu verifikasi"}</span>
      </div>
      <p className="mb-6 text-xs text-slate-500">Setelah mengajukan email baru, status akunmu sementara menjadi belum terverifikasi hingga tautan di email baru di klik.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Email saat ini</label>
          <input value={user?.email ?? ""} disabled className="w-full rounded-lg border border-slate-300 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Email baru</label>
          <input type="email" placeholder="email baru" {...register("newEmail")} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600" />
          {errors.newEmail && <p className="mt-1 text-xs text-red-600">{errors.newEmail.message}</p>}
        </div>
        {status && <div className={`rounded-lg border px-4 py-2.5 text-sm ${status.type === "ok" ? "border-teal-200 bg-teal-50 text-teal-800" : "border-red-200 bg-red-50 text-red-800"}`}>{status.text}</div>}
        <button type="submit" disabled={isSubmitting} className="rounded-lg bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50">
          {isSubmitting ? "Mengirim..." : "Kirim Link Verifikasi"}
        </button>
      </form>
    </div>
  );
}
