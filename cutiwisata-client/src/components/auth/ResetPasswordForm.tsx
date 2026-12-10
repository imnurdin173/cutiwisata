"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle } from "lucide-react";
import { resetPasswordSchema, type ResetPasswordForm as ResetValues } from "@/validations/auth.schema";
import { resetPasswordApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";
import { AuthCard } from "./AuthCard";
import { PasswordField } from "./PasswordField";
import { PasswordCheckList } from "./PasswordCheckList";

export function InvalidResetTokenCard({ message }: { message: string }) {
  return (
    <AuthCard showMascot={false}>
      <div className="flex flex-col items-center text-center">
        <div className="mb-3 rounded-full bg-amber-100 p-3 text-amber-700"><AlertTriangle className="h-7 w-7" /></div>
        <h1 className="text-lg font-bold text-slate-800">Tautan Reset Tidak Berlaku</h1>
        <p className="mt-1 text-xs text-slate-600">{message}</p>
        <Link href="/forgot-password" className="mt-5 block w-full rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
          Minta Link Reset Baru
        </Link>
      </div>
    </AuthCard>
  );
}

async function submitNewPassword(token: string, values: ResetValues, onDone: () => void, onError: (m: string) => void) {
  try {
    onError("");
    await resetPasswordApi(token, values);
    onDone();
  } catch (err) {
    onError(getErrorMessage(err));
  }
}

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<ResetValues>({ resolver: zodResolver(resetPasswordSchema) });

  return (
    <AuthCard showMascot={false}>
      <h1 className="text-xl font-bold text-slate-800">Buat Kata Sandi Baru</h1>
      <p className="mt-1 mb-5 text-xs text-slate-600 sm:text-sm">Verifikasimu telah selesai. Silakan masukkan kata sandi baru.</p>
      {serverError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{serverError}</div>}
      <form onSubmit={handleSubmit((v) => submitNewPassword(token, v, () => router.push("/user/login?step=form"), setServerError))} className="space-y-4">
        <div>
          <PasswordField label="Kata Sandi Baru*" registration={register("password")} error={errors.password?.message} />
          <PasswordCheckList value={watch("password")} />
        </div>
        <PasswordField label="Konfirmasi Kata Sandi*" registration={register("confirmPassword")} error={errors.confirmPassword?.message} />
        <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50">
          {isSubmitting ? "Menyimpan..." : "Simpan"}
        </button>
      </form>
    </AuthCard>
  );
}