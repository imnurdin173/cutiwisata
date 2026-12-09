import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { CheckEmailSentView } from "@/components/auth/CheckEmailSentView";
import { RegisterEmailForm, UserRegisterChoice } from "@/components/auth/RegisterForms";

export const metadata: Metadata = {title: "Daftar Wisatawan"}

interface RegisterQuery {
    step?: string
    email?: string
}

async function UserRegisterContent({searchParams}: {searchParams: Promise<RegisterQuery>}) {
    const {step, email} = await searchParams
    if (step === "sent" && email) {
    return <CheckEmailSentView email={email} backHref="/user/register?step=email" />;
  }
  return step === "email" ? <RegisterEmailForm role="USER" /> : <UserRegisterChoice />
}

export default function UserRegisterPage({searchParams}: {searchParams: Promise<RegisterQuery>}) {
    return (
        <AuthCard showMascot>
            <Suspense fallback={<p className="py-10 text-center text-sm text-slate-500">Memuat...</p>}>
                <UserRegisterContent searchParams={searchParams} />
            </Suspense>
        </AuthCard>
    )
}