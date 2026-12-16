"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PasswordField } from "../auth/PasswordField";
import { getErrorMessage } from "@/lib/axios";
import { getMeApi } from "@/services/auth.service";
import { changePasswordApi } from "@/services/profile.service";
import type { AuthUser } from "@/types/auth";
import { changePasswordSchema, type ChangePasswordForm as FormValues } from "@/validations/profile.schema";

export function ChangePasswordForm() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(changePasswordSchema),
  });

  useEffect(() => {
    getMeApi()
      .then(setUser)
      .catch((err) => setStatus({ type: "err", text: getErrorMessage(err) }));
  }, []);

  const onSubmit = async (values: FormValues) => {
    setStatus(null);
    try {
      const res = await changePasswordApi(values);
      reset();
      setStatus({ type: "ok", text: res.message });
    } catch (err) {
      setStatus({ type: "err", text: getErrorMessage(err) });
    }
  };

  if (!user && !status) return <div className="rounded-xl bg-white p-6 text-sm text-slate-500 shadow-sm">Memuat ...</div>;
  if (user?.authProvider === "GOOGLE") {
    return <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-800 shadow-sm">Akun kamu terdaftar melalui Google, sehingga tidak menggunakan kakta sandi.</div>;
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h1 className="mb-1 text-xl font-bold text-slate-800">Ubah Kata Sandi</h1>
      <p className="mb-6 text-xs text-slate-500">Pastikan kata sandi baru minimal 8 karakter dengan huruf besar, huruf kecil, dan angka.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
        <PasswordField label="Kata Sandi saat ini" registration={register("currentPassword")} error={errors.currentPassword?.message} />
        <PasswordField label="Kata Sandi Baru" registration={register("newPassword")} error={errors.newPassword?.message} />
        <PasswordField label="Konfirmasi Kata Sandi Baru" registration={register("confirmPassword")} error={errors.confirmPassword?.message} />
        {status && (
            <div className={`rounded-lg border px-4 py-2.5 text-sm ${status.type === "ok" ? "border-teal-200 bg-teal-50 text-teal-800" : "border-red-200 bg-red-50 text-red-800"}`}>
                {status.text}
            </div>
        )}
        <button type="submit" disabled={isSubmitting} className="rounded-lg bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50">
            {isSubmitting ? "Menyimpan...": "Simpan Kata Sandi"}
        </button>
      </form>
    </div>
  );
}
