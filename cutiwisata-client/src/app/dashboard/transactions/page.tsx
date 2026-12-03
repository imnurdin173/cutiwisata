import TransactionsTable from "@/components/dashboard/transactions/transactionsTable";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Data Pesanan & Transaksi"
};

export default function TransactionsPage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Data Pesanan & Transaksi</h1>
    <TransactionsTable />
    </div>
  );
}