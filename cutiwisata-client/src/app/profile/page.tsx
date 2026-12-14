import Link from "next/link";
import { ProfileEditor } from "@/components/profile/ProfileEditor";

export default function UserProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-medium text-teal-700 hover:underline">
            ← Kembali ke Beranda
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/profile/change-email" className="text-sm font-medium text-teal-700 hover:underline">
              Ubah Email →
            </Link>
            <Link href="/profile/change-password" className="text-sm font-medium text-orange-600 hover:underline">
              Ubah Kata Sandi →
            </Link>
          </div>
        </div>
        <ProfileEditor />
      </div>
    </main>
  );
}
