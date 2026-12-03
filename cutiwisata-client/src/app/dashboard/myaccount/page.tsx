import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Buat Layanan & Properti"
};

export default function MyAccountPage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Lihat Profile disini</h1>
    </div>
  );
}