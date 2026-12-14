"use client";

import Link from "next/link";
import { ShoppingBag, Smartphone } from "lucide-react";

interface Props {
  isGuest: boolean;
  scrolled: boolean;
}

export function NavbarTopBar({ isGuest, scrolled }: Props) {
  const bgClass = scrolled ? "bg-teal-700 text-white" : "bg-slate-950/45 text-white/90";

  return (
    <div className={`hidden border-b border-white/10 transition-colors duration-300 md:block ${bgClass}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
        <span>Kalender transparan tarif penginapan real-time di Indonesia</span>
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-1.5 opacity-90">
            <Smartphone className="h-3.5 w-3.5" />
            Dapatkan di Smartphone
          </span>
          {isGuest && (
            <Link href="/user/login" className="inline-flex items-center gap-1.5 hover:underline">
              <ShoppingBag className="h-3.5 w-3.5" />
              Pesananmu
            </Link>
          )}
          <Link href="/tenant/register" className="inline-flex items-center gap-1.5 font-medium underline-offset-2 hover:underline">
            <img src="/mascot-tenant.png" alt="Mitra" className="h-4 w-4 object-contain" />
            Jadi Mitra KSO CutiWisata
          </Link>
        </div>
      </div>
    </div>
  );
}
