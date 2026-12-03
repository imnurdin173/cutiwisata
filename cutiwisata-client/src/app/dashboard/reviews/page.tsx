import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Ulasan & Rating"
};

export default function HelpCarePage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Ulasan</h1>
    </div>
  );
}