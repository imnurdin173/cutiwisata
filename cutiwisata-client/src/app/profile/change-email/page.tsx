import Link from "next/link";
import { ChangeEmailForm } from "@/components/profile/ChangeEmailForm";

export default function UserChangeEmailPage() {
    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10">
            <div className="mx-auto max-w-3xl space-y-4">
                <Link href="/profile" className="inline-block text-sm font-medium text-teal-700 hover:underline">
                 ← Kembali ke Profile
                </Link>
                <ChangeEmailForm />
            </div>
        </main>
    )
}