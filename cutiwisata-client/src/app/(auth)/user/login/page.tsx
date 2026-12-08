import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { RolePickerStep } from "@/components/auth/RolePickerStep";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {title: "Masuk Wisatawan"}

async function UserLoginContent({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  const { step } = await searchParams;
  const isFormStep = step === "form";
  return (
    <AuthCard showMascot={isFormStep}>
      {isFormStep ? <LoginForm role="USER" /> : <RolePickerStep activeRole="USER" />}
    </AuthCard>
  );
}
export default function UserLoginPage({ searchParams }: { searchParams: Promise<{ step?: string }> }) {
  return (
    <Suspense fallback={<AuthCard><p className="py-10 text-center text-sm text-slate-500">Memuat...</p></AuthCard>}>
      <UserLoginContent searchParams={searchParams} />
    </Suspense>
  );
}