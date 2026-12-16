import type { Metadata } from "next";
import { ChangeEmailForm } from "@/components/profile/ChangeEmailForm";

export const metadata: Metadata = {
    title: "Buat Layanan & Properti"
};

export default function TenantChangeEmailPage() {
  return <ChangeEmailForm />
}