import { Star } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profil (nama)",
};

export default function ProfilePage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      {/* <h1 className="text-xl font-bold">Profil</h1> */}
      <div className="w-full bg-teal-100 rounded-md p-10">
        <div className="flex">
          <Image
            src="/Avatar-tenant-kangasep.png"
            alt="Foto Profil Tenant"
            width={150}
            height={150}
            className="rounded-full"
          />
          <div className="flex">
            <span className="max-w-150 text-md truncate font-semibold">
              Kang Asep
            </span>
          </div>
          <div className="flex">
            <Star size={24} color="#eab308" fill="#eab308" />
            <Star size={24} color="#eab308" fill="#eab308" />
            <Star size={24} color="#eab308" fill="#eab308" />
            <Star size={24} color="#eab308" fill="#eab308" />
            <Star size={24} color="#eab308" fill="#eab308" />
          </div>
        </div>
      </div>

      <div className="flex">
        <div>
            <p>Properti & Ulasan Sekilas terbaru</p>
        </div>
        <div>
            <p>Log</p>
        </div>
      </div>
    </div>
  );
}
