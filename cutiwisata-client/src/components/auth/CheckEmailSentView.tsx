"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, MailCheck, Send } from "lucide-react";
import { resendVerifyApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";

function useCountdown(initial = 60) {
  const [seconds, setSeconds] = useState(initial);
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  return { seconds, resetCountdown: () => setSeconds(initial) };
}

function EnvelopeIllustration() {
  return (
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-brand-teal">
      <MailCheck className="h-10 w-10" />
      <span className="absolute -top-1.5 -right-1.5 rounded-full bg-orange-100 p-1.5 text-brand-coral">
        <Send className="h-4 w-4" />
      </span>
    </div>
  );
}

function ResendTimerLine({ seconds, onResend }: { seconds: number; onResend: () => void }) {
  const formatted = `00:${String(seconds).padStart(2, "0")}`;
  if (seconds > 0) {
    return (
      <p className="mt-2 text-xs text-slate-500">
        Belum menerima email? Kirim ulang dalam <span className="font-semibold text-brand-coral">{formatted}</span>
      </p>
    );
  }
  return (
    <button type="button" onClick={onResend} className="mt-2 text-xs font-semibold text-brand-coral hover:underline">
      Kirim ulang link verifikasi
    </button>
  );
}

function SentActions({ backHref }: { backHref: string }) {
  return (
    <div className="mt-6 space-y-3 text-center">
      <a href="https://mail.google.com" target="_blank" rel="noreferrer" className="block w-full rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700">
        Pergi ke halaman Email
      </a>
      <Link href={backHref} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 underline">
        <ChevronLeft className="h-4 w-4" /> Kembali ke Daftar Akun
      </Link>
    </div>
  );
}

async function runResend(email: string, onReset: () => void, onFeedback: (m: string) => void) {
  try {
    await resendVerifyApi(email);
    onFeedback("Link verifikasi baru berhasil dikirim!");
    onReset();
  } catch (err) {
    onFeedback(getErrorMessage(err));
  }
}

export function CheckEmailSentView({ email, backHref }: { email: string; backHref: string }) {
  const { seconds, resetCountdown } = useCountdown(60);
  const [feedback, setFeedback] = useState("");
  return (
    <div>
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">
        <EnvelopeIllustration />
        <div>
          <h1 className="text-xl font-bold text-slate-800">Periksa Email Anda</h1>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Kami telah mengirimkan link verifikasi ke email <strong className="text-slate-800">{email}</strong>
          </p>
          <ResendTimerLine seconds={seconds} onResend={() => runResend(email, resetCountdown, setFeedback)} />
          {feedback && <p className="mt-1.5 text-xs font-medium text-brand-teal">{feedback}</p>}
        </div>
      </div>
      <SentActions backHref={backHref} />
    </div>
  );
}
