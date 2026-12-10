"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check } from "lucide-react";
import { resendVerifyApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";
import { AuthCard } from "./AuthCard";

export function PasswordCheckList({ value = "" }: { value?: string }) {
  const hasMinLen = value.length >= 8;
  const hasCombo = /[A-Z]/.test(value) && /[a-z]/.test(value) && /[0-9]/.test(value);
  return (
    <ul className="mt-1.5 space-y-1 text-[11px]">
      <li className={`flex items-center gap-1.5 ${hasMinLen ? "font-medium text-brand-teal" : "text-slate-400"}`}>
        <Check className="h-3.5 w-3.5" /> Minimal 8 karakter
      </li>
      <li className={`flex items-center gap-1.5 ${hasCombo ? "font-medium text-brand-teal" : "text-slate-400"}`}>
        <Check className="h-3.5 w-3.5" /> Kombinasi huruf besar, kecil, dan angka
      </li>
    </ul>
  );
}

async function handleResendExpired(email: string, onInfo: (m: string) => void) {
  if (!email.trim()) return onInfo("Masukkan email Anda terlebih dahulu");
  try {
    await resendVerifyApi(email.trim());
    onInfo("Link verifikasi baru telah dikirim! Silakan cek inbox email anda.");
  } catch (err) {
    onInfo(getErrorMessage(err));
  }
}

export function ExpiredTokenCard({ message, initialEmail = "" }: { message: string; initialEmail?: string }) {
  const [email, setEmail] = useState(initialEmail);
  const [info, setInfo] = useState("");
  return (
    <AuthCard showMascot={false}>
      <div className="flex flex-col items-center text-center">
        <div className="mb-3 rounded-full bg-amber-100 p-3 text-amber-700"></div>
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h1 className="text-lg font-bold text-slate-800">Tautan verifikasi tidak berlaku</h1>
      <p className="mt-1 text-xs text-slate-600">{message}</p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Masukkan email yang terdaftar"
        className="mt-4 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-brand-teal"
      />
      <button type="button" onClick={() => handleResendExpired(email, setInfo)} className="mt-3 w-full rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
        Kirim Ulang Email Verifikasi
      </button>
      {info && <p className="mt-2 text-xs font-medium text-brand-teal">{info}</p>}
      <Link href="/user/login" className="mt-4 text-xs font-semibold text-slate-600 underline">
        Kembali ke Halaman Masuk
      </Link>
    </AuthCard>
  );
}
