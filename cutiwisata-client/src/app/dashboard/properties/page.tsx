import type { Metadata } from "next";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PropertyTable from "@/components/dashboard/properties-list/propertyTable";
export const metadata: Metadata = {
    title: "Layanan & Properti"
};

export default function PropertiesPage() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold">Properties list</h1>
      <PropertyTable />
    </div>
  );
}