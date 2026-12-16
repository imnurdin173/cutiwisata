"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HelpCircle, Icon, LogOut, Pencil, Receipt, Star, User } from "lucide-react";
import { logoutApi } from "@/services/auth.service";
import type { AuthUser } from "@/types/auth";

interface Props {
  user: AuthUser;
  onLoggedOut: () => void;
}

const MENU_LINKS = [
  { href: "/profile", label: "Kelola Akun", icon: User },
  { href: "/bookings", label: "Riwayat Transaksi", icon: Receipt },
  { href: "#", label: "Tiket Bantuan", icon: HelpCircle },
  { href: "#", label: "Ulasan Saya", icon: Star },
];

const getInitials = (user: AuthUser) => (user.name ?? user.email).slice(0, 2).toUpperCase();

export function UserAvatarMenu({ user, onLoggedOut }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutside);
    return () => document.removeEventListener("mousedown", closeOnOutside);
  }, []);

  const handleLogout = async () => {
    await logoutApi().catch(() => null);
    setOpen(false);
    onLoggedOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div ref={menuRef} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-white/80 bg-teal-600 text-xs font-bold text-white shadow-sm">
        {user.avatar ? <img src={user.avatar} alt="Avatar" className="h-full w-full object-cover" /> : getInitials(user)}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl bg-white text-slate-700 shadow-xl ring-1 ring-slate-200">
          <div className="flex items-center justify-between bg-gradient-to-r from-teal-700 to-teal-900 px-4 py-3 text-white">
            <span className="truncate text-sm font-semibold">{user.name ?? user.email}</span>
            <Link href="/profile" onClick={() => setOpen(false)} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-teal-800 hover:bg-slate-100">
              <Pencil className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="py-1.5">
            {MENU_LINKS.map(({ href, label, icon: Icon }) => (
              <Link key={label} href={href} onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-slate-50">
                <Icon className="h-4 w-4 text-slate-500" />
                {label}
              </Link>
            ))}
            <button type="button" onClick={handleLogout} className="mt-1 flex w-full items-center gap-3 border-t border-slate-100 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50">
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
