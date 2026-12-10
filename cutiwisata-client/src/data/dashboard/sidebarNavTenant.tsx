import {
  LayoutDashboard,
  Layers,
  Users,
  FileText,
  MessageCircle,
  BarChart3,
  UserCog,
  Settings,
  LifeBuoy,
} from "lucide-react";
import type { NavItem } from "@/types/dashboard";

export const NAV_ITEMS_TENANT: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    label: "Layanan & Properti",
    href: "#",
    icon: Layers,
    children: [
      { label: "Buat Baru", href: "/dashboard/properties/create" },
      { label: "Data Properti Saya", href: "/dashboard/properties" },
      { label: "Unit & Paket", href: "/dashboard/properties/units" },
      { label: "Aturan Musiman", href: "/dashboard/properties/musiman" },
      { label: "Kategori", href: "/dashboard/properties/kategori" },
    ],
  },
  {
    label: "Pelanggan",
    href: "#",
    icon: Users,
    children: [
      { label: "Pelanggan Aktif", href: "#" },
      { label: "Riwayat Pelanggan", href: "#" },
    ],
  },
  { label: "Pesanan & Transaksi", href: "#", icon: FileText, children: [
    {label: "Data Transaksi", href: "/dashboard/transactions"},
    {label: "Data Transfer Manual", href: "/dashboard/transactions/transfer-manual"}
  ] },
  { label: "Ulasan", href: "/dashboard/reviews", icon: MessageCircle },
  { label: "Laporan", href: "/dashboard/reports", icon: BarChart3 },
  {
    label: "Kelola Akun",
    href: "#",
    icon: UserCog,
    children: [
      { label: "Ubah Profil", href: "/dashboard/myaccount/editprofile" },
      { label: "Ubah Email Akun", href: "/dashboard/myaccount/change-email" },
      { label: "Ubah Password", href: "/dashboard/myaccount/change-password" },
    ],
  },
  {
    label: "Pengaturan Aplikasi",
    href: "/dashboard/settings",
    icon: Settings,
    children: [
      { label: "Ubah Bahasa", href: "#" },
      { label: "Ubah Tampilan", href: "#" },
      { label: "Aksesibilitas", href: "#" },
    ],
  },
  { label: "Pusat Bantuan", href: "/dashboard/helpcare", icon: LifeBuoy },
];
