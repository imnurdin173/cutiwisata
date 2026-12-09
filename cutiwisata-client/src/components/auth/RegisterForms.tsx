"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, Mail } from "lucide-react";
import { emailOnlySchema, type EmailOnlyForm } from "@/validations/auth.schema";
import { registerByRoleApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";
import type { UserRole } from "@/types/auth";
import { GoogleAuthButton } from "./GoogleAuthButton";

function TermsNote() {
  return (
    <p className="mt-6 text-center text-[11px] leading-relaxed text-slate-500">
      Dengan melanjutkan, Anda menyetujui <span className="font-medium text-blue-600">Kebijakan Privasi</span> dan <span className="font-medium text-blue-600">Syarat & Ketentuan</span> CutiWisata
    </p>
  );
}

function SwitchAccountLinks({ role }: { role: UserRole }) {
  const isTenant = role === "TENANT";
  const otherHref = isTenant ? "/user/register" : "/tenant/register";
  const loginHref = isTenant ? "/tenant/login?step=form" : "/user/login?step=form";
  return (
    <div className="mt-5 space-y-2 text-xs text-slate-600">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span>{isTenant ? "Ingin mencari tempat menginap?" : "Ingin menyewakan villa/wisma Anda?"}</span>
        <Link href={otherHref} className="font-semibold text-brand-coral hover:underline">
          {isTenant ? "Daftar sebagai Wisatawan" : "Daftar sebagai Tenant"}
        </Link>
      </div>
      <p className="pt-1 text-center">
        Sudah punya akun?{" "}
        <Link href={loginHref} className="font-semibold text-brand-teal hover:underline">
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}

export function UserRegisterChoice() {
  const router = useRouter();
  const [error, setError] = useState("");
  return (
    <div>
      <h1 className="text-xl font-bold text-slate-800">Masuk atau daftarkan akun</h1>
      <p className="mt-1 text-xs text-slate-600 sm:text-sm">Daftarkan akunmu secara gratis untuk mendapatkan promo menarik</p>
      {error && <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>}
      <div className="mt-5 space-y-3">
        <GoogleAuthButton role="USER" onSuccessRedirect={(p) => router.push(p)} onError={setError} />
        <Link href="/user/register?step=email" className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-slate-400 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50">
          <Mail className="h-4 w-4" /> Lanjut dengan email
        </Link>
      </div>
      <SwitchAccountLinks role="USER" />
      <TermsNote />
    </div>
  );
}

function TenantGoogleTop({ onRedirect, onError }: { onRedirect: (p: string) => void; onError: (m: string) => void }) {
  return (
    <div className="mb-4">
      <h1 className="text-xl font-bold text-slate-800">Masuk atau daftarkan akun Tenant</h1>
      <p className="mt-1 mb-4 text-xs text-slate-600 sm:text-sm">Daftarkan akun kemitraanmu secara gratis untuk mulai menyewakan properti</p>
      <GoogleAuthButton role="TENANT" onSuccessRedirect={onRedirect} onError={onError} />
      <p className="mt-4 text-center text-xs text-slate-500">atau masukkan email</p>
    </div>
  );
}

async function submitEmailRegister(role: UserRole, values: EmailOnlyForm, onSent: (email: string) => void, onError: (m: string) => void) {
  try {
    onError("");
    await registerByRoleApi(role, values.email);
    onSent(values.email);
  } catch (err) {
    onError(getErrorMessage(err));
  }
}

export function RegisterEmailForm({ role, showGoogleTop = false }: { role: UserRole; showGoogleTop?: boolean }) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailOnlyForm>({ resolver: zodResolver(emailOnlySchema) });
  const basePath = role === "TENANT" ? "/tenant/register" : "/user/register";

  return (
    <div>
      {showGoogleTop ? (
        <TenantGoogleTop onRedirect={(p) => router.push(p)} onError={setServerError} />
      ) : (
        <div className="mb-5 flex items-center gap-2">
          <Link href="/user/register" className="rounded-md p-1 text-slate-600 hover:bg-slate-100">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-lg font-bold text-slate-800 sm:text-xl">Masukkan emailmu untuk mendaftarkan akun</h1>
        </div>
      )}
      {serverError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{serverError}</div>}
      <form onSubmit={handleSubmit((v) => submitEmailRegister(role, v, (em) => router.push(`${basePath}?step=sent&email=${encodeURIComponent(em)}`), setServerError))} className="space-y-4">
        <div>
          <input
            type="email"
            placeholder={role === "TENANT" ? "tenanttesting@gmail.com" : "usertesting@gmail.com"}
            {...register("email")}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-teal"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50">
          {isSubmitting ? "Mengirim link..." : "Lanjutkan Verifikasi Email"}
        </button>
      </form>
      {showGoogleTop && <SwitchAccountLinks role="TENANT" />}
      <TermsNote />
    </div>
  );
}
