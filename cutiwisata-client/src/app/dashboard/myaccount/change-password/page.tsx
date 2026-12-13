import type { Metadata } from "next";
import { ChangePasswordForm } from "@/components/profile/ChangePasswordForm";

export const metadata: Metadata = {
    title: "Buat Layanan & Properti"
};

export default function TenantChangePasswordPage() {
  return <ChangePasswordForm />
}