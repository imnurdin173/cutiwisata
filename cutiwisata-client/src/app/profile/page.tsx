import Link from "next/link";
import { ProfileEditor } from "@/components/profile/ProfileEditor";

export default function UserProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-4">
        <Link href="/" className="inline-block text-sm font-medium text-teal-700 hover:underline">
          ← Kembali ke Beranda
        </Link>
        < ProfileEditor />
      </div>
    </main>
  );
}
