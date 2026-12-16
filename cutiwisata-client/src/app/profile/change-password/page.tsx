import Link from "next/link";
import { ChangePasswordForm } from "@/components/profile/ChangePasswordForm";

export default function UserChangePasswordPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-4">
        <Link href="/profile" className="inline-block text-sm font-medium text-teal-700 hover:underline">
          ← Kembali ke Profil
        </Link>
        <ChangePasswordForm />
      </div>
    </main>
  );
}
