"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { checkVerifyTokenApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";
import type { UserRole } from "@/types/auth";
import { AuthCard } from "@/components/auth/AuthCard";
import { ExpiredTokenCard } from "@/components/auth/PasswordCheckList";
import { VerifyUserForm } from "@/components/auth/VerifyUserForm";
import { TenantOnboardingForm } from "@/components/auth/TenantOnboardingForm";

interface TokenCheckState {
  status: "loading" | "valid" | "invalid";
  role: UserRole;
  email: string;
  errorMsg: string;
}

function useVerifyTokenCheck(isGoogleTenant: boolean, token: string, fallbackEmail: string) {
  const [state, setState] = useState<TokenCheckState>({
    status: isGoogleTenant ? "valid" : "loading",
    role: "USER",
    email: fallbackEmail,
    errorMsg: "",
  });

  useEffect(() => {
    if (isGoogleTenant) return;
    if (!token) return setState((s) => ({ ...s, status: "invalid", errorMsg: "Token Verifikasi tidak ditemukkan di URL." }));
    checkVerifyTokenApi(token)
      .then((res) => setState({ status: "valid", role: res.role, email: res.email, errorMsg: "" }))
      .catch((err) => setState((s) => ({ ...s, status: "invalid", errorMsg: getErrorMessage(err) })));
  }, [isGoogleTenant, token]);
  return state;
}

function VerifyEmailRouter() {
  const params = useSearchParams();
  const isGoogleTenant = params.get("mode") === "google-tenant";
  const token = params.get("token") ?? "";
  const emailParam = params.get("email") ?? "";
  const check = useVerifyTokenCheck(isGoogleTenant, token, emailParam);

  if (isGoogleTenant) return <TenantOnboardingForm mode="google" />;
  if (check.status === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <AuthCard>
          <p className="py-10 text-center text-sm text-slate-500">Memeriksa tautan verifikasi...</p>
        </AuthCard>
      </main>
    );
  }
  if (check.status === "invalid") {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <ExpiredTokenCard message={check.errorMsg} initialEmail={check.email} />
      </main>
    );
  }
  if (check.role === "TENANT") return <TenantOnboardingForm mode="email" token={token} />;
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <VerifyUserForm token={token} email={check.email} />
    </main>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center px-4">
          <AuthCard>
            <p className="py-10 text-center text-sm text-slate-500">Memuat...</p>
          </AuthCard>
        </main>
      }
    >
      <VerifyEmailRouter />
    </Suspense>
  );
}
