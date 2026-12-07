import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "My Account"
};

export default function MyAccountPage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Setting Account disini</h1>
    </div>
  );
}