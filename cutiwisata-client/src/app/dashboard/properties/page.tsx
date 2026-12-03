import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Layanan & Properti"
};

export default function PropertiesPage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Properties list</h1>
    </div>
  );
}