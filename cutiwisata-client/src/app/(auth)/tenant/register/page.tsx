import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { CheckEmailSentView } from "@/components/auth/CheckEmailSentView";
import { RegisterEmailForm } from "@/components/auth/RegisterForms";

export const metadata: Metadata = {title: "Daftar Tenant"}

interface RegisterQuery {
    step?: string
    email?: string
}

async function TenantRegisterContent({searchParams}: {searchParams: Promise<RegisterQuery>}) {
    const {step, email} = await searchParams
    if (step === "sent" && email) {
        return <CheckEmailSentView email={email} backHref="/tenant/register" />
    }
    return <RegisterEmailForm role="TENANT" showGoogleTop />
}

export default function TenantRegisterPage({searchParams}: {searchParams: Promise<RegisterQuery>}) {
    return (
        <AuthCard showMascot={false}>
            <Suspense fallback={<p className="py-10 text-center text-sm text-slate-500">Memuat...</p>}>
                <TenantRegisterContent searchParams={searchParams}/>
            </Suspense>
        </AuthCard>
    )
}