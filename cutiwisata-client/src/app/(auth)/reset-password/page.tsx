"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { checkResetTokenApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";
import { AuthCard } from "@/components/auth/AuthCard";
import { InvalidResetTokenCard, ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

function useResetTokenStatus(token: string) {
  const [status, setStatus] = useState<"loading" | "valid" | "invalid">("loading");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("invalid");
      setErrorMsg("Token reset kata sandi tidak ditemukkan di URL");
      return;
    }
    checkResetTokenApi(token)
      .then(() => setStatus("valid"))
      .catch((err) => {
        setStatus("invalid");
        setErrorMsg(getErrorMessage(err));
      });
  }, [token]);
  return { status, errorMsg };
}

function ResetPasswordRouter() {
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const { status, errorMsg } = useResetTokenStatus(token);

  if (status === "loading") {
    return (
      <AuthCard>
        <p className="py-10 text-center text-sm text-slate-500">Memeriksa tautan reset kata sandi...</p>
      </AuthCard>
    );
  }
  return status === "valid" ? <ResetPasswordForm token={token} /> : <InvalidResetTokenCard message={errorMsg} />;
}

export default function ResetPasswordPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center px-4 py-10">
      <Suspense
        fallback={
          <AuthCard>
            <p className="py-10 text-center text-sm text-slate-500">Memuat...</p>
          </AuthCard>
        }
      >
        <ResetPasswordRouter />
      </Suspense>
    </main>
  );
}
