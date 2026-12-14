"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AuthCard } from "@/components/auth/AuthCard";
import { getErrorMessage } from "@/lib/axios";
import { confirmChangeEmailApi } from "@/services/profile.service";
import type { AuthUser } from "@/types/auth";

function VerifyChangeEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [error, setError] = useState(token ? "" : "Token verifikasi tidak ditemukkan");

  useEffect(() => {
    if (!token) return;
    confirmChangeEmailApi(token)
      .then(setUser)
      .catch((err) => setError(getErrorMessage(err)));
  }, [token]);

  if (error) {
    return (
      <div className="space-y-4 text-center">
        <h1 className="text-lg font-bold text-slate-800">Verifikasi Email Gagal</h1>
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>
        <Link href="/" className="inline-block text-sm font-semibold text-teal-700 hover:underline">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  if (!user) return <p className="py-6 text-center text-sm text-slate-600">Memverifikasi email baru kamu...</p>;

  const nextHref = user.role === "TENANT" ? "/dashboard/myaccount/edit-profile" : "/profile";
  return (
    <div className="space-y-4 text-center">
      <h1 className="text-lg font-bold text-slate-800">Email berhasil diperbarui!</h1>
      <p className="text-sm text-slate-600">
        Email akunmu sekarang aktif menggunakan <strong>{user.email}</strong>
      </p>
      <Link href={nextHref} className="inline-block rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
        Lanjut ke Profile
      </Link>
    </div>
  );
}

export default function VerifyChangeEmailPage() {
  return (
    <AuthCard>
      <Suspense fallback={<p className="py-6 text-center text-sm text-slate-600">Memuat...</p>}>
        <VerifyChangeEmailContent />
      </Suspense>
    </AuthCard>
  );
}
