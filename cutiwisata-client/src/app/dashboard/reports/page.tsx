import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Laporan "
};

export default function ReportsPage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Reports</h1>
    </div>
  );
}