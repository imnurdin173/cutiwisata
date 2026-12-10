"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, MailCheck } from "lucide-react";
import { emailOnlySchema, type EmailOnlyForm } from "@/validations/auth.schema";
import { forgotPasswordApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";

function ForgotHeader({ backHref }: { backHref: string }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2">
        <Link href={backHref} className="rounded-md p-1 text-slate-600 hover:bg-slate-100"></Link>
        <h1 className="text-xl font-bold text-slate-800">Lupa Kata Sandi</h1>
      </div>
      <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">Kami akan membantu Anda mengatasi. Silakan masukkan email terdaftar untuk mendapatkan link atur ulang kata sandi.</p>
    </div>
  );
}

async function submitForgot(values: EmailOnlyForm, onSent: (email: string) => void, onError: (m: string) => void) {
  try {
    onError("");
    await forgotPasswordApi(values.email);
    onSent(values.email);
  } catch (err) {
    onError(getErrorMessage(err));
  }
}

export function ForgotEmailForm({ roleParam = "user" }: { roleParam?: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailOnlyForm>({ resolver: zodResolver(emailOnlySchema) });
  const backHref = roleParam === "tenant" ? "/tenant/login?step=form" : "/user/login?step=form";

  return (
    <div>
      <ForgotHeader backHref={backHref} />
      {serverError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{serverError}</div>}
      <form onSubmit={handleSubmit((v) => submitForgot(v, (em) => router.push(`/forgot-password?step=sent&role=${roleParam}&email${encodeURIComponent(em)}`), setServerError))} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">Alamat Email</label>
          <input type="email" placeholder="Masukkan email terdaftar" {...register("email")} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-teal" />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50">
          {isSubmitting ? "Mengirim..." : "Kirim"}
        </button>
      </form>
    </div>
  );
}

export function ResetEmailSentView({email, roleParam = "user"}: {email: string; roleParam?: string}) {
    const [info, setInfo] = useState("")
    const loginHref = roleParam === "tenant" ? "/tenant/login?step=form" : "/user/login?step=form"
    const resendReset = async () => {
        try {await forgotPasswordApi(email); setInfo("Link reset baru berhasil dikirim!")} catch (e) {setInfo(getErrorMessage(e))}
    }
    return (
        <div className="text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-brand-teal">
                <MailCheck className="h-8 w-8" />
            </div>
            <h1 className="text-xl font-bold text-slate-800">Periksa Email Anda</h1>
            <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
                Kami telah mengirimkan link atur ulang kata sandi anda ke <strong className="text-slate-800">{email}</strong>
            </p>
            <button type="button" onClick={resendReset} className="mt-3 text-xs font-semibold text-brand-coral hover:underline">
                Belum menerima email? Kirim ulang link
            </button>
            {info && <p className="mt-1.5 text-xs font-medium text-brand-teal">{info}</p>}
            <a href="https://mail.google.com" target="_blank" rel="noreferrer" className="mt-5 block w-full rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white hover:bg-teal-700">Pergi ke halaman Email</a>
            <Link href={loginHref} className="mt-3 inline-block text-xs font-semibold text-slate-600 underline">Kembali ke Halaman Masuk</Link>
        </div>
    )
}