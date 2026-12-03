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
      { label: "Buat Baru", href: "/properti/baru" },
      { label: "Data Properti Saya", href: "/properti" },
      { label: "Unit & Paket", href: "/properti/unit" },
      { label: "Aturan Musiman", href: "/properti/musiman" },
      { label: "Kategori", href: "/properti/kategori" },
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
    {label: "Data Transaksi", href: "#"},
    {label: "Data Transfer Manual", href: "#"}
  ] },
  { label: "Ulasan", href: "/ulasan", icon: MessageCircle },
  { label: "Laporan", href: "/laporan", icon: BarChart3 },
  {
    label: "Kelola Akun",
    href: "#",
    icon: UserCog,
    children: [
      { label: "Ubah Profil", href: "#" },
      { label: "Ubah Email Akun", href: "#" },
      { label: "Ubah Password", href: "#" },
    ],
  },
  {
    label: "Pengaturan Aplikasi",
    href: "/pengaturan",
    icon: Settings,
    children: [
      { label: "Ubah Bahasa", href: "#" },
      { label: "Ubah Tampilan", href: "#" },
      { label: "Aksesibilitas", href: "#" },
    ],
  },
  { label: "Pusat Bantuan", href: "/bantuan", icon: LifeBuoy },
];
