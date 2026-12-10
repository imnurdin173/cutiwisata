import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { ForgotEmailForm, ResetEmailSentView } from "@/components/auth/ForgotPasswordViews";

export const metadata: Metadata = { title: "Lupa Kata Sandi" };

interface ForgotQuery {
  step?: string;
  email?: string;
  role?: string;
}

async function ForgotPasswordContent({ searchParams }: { searchParams: Promise<ForgotQuery> }) {
  const { step, email, role = "user" } = await searchParams;
  if (step === "sent" && email) {
    return <ResetEmailSentView email={email} roleParam={role} />;
  }
  return <ForgotEmailForm roleParam={role} />;
}

export default function ForgotPasswordPage({ searchParams }: { searchParams: Promise<ForgotQuery> }) {
  return (
    <main className="flex min-h-screen w-full items-center justify-center px-4 py-10">
      <AuthCard showMascot={false}>
        <Suspense fallback={<p className="py-10 text-center text-sm text-slate-500">Memuat...</p>}>
          <ForgotPasswordContent searchParams={searchParams} />
        </Suspense>
      </AuthCard>
    </main>
  );
}
