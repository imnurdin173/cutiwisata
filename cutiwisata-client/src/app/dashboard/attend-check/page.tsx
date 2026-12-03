import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Layanan FastCheck Pengunjung"
};

export default function AttendCheckPage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Layanan FastCheck Pengunjung </h1>
    </div>
  );
}