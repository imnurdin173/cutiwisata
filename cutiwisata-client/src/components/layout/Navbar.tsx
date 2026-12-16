"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BadgePercent, Bell, Headphones, Heart, Home, Menu, ShoppingBag, X } from "lucide-react";
import { getMeApi } from "@/services/auth.service";
import type { AuthUser } from "@/types/auth";
import { NavbarTopBar } from "./NavbarTopBar";
import { UserAvatarMenu } from "./UserAvatarMenu";

interface Props {
  variant?: "transparent" | "solid";
}

const CENTER_LINKS = [
  { href: "#", label: "Villa/Wisma", icon: Home, iconCls: "text-orange-500" },
  { href: "#", label: "Promo / Voucher", icon: BadgePercent, iconCls: "text-red-500" },
  { href: "#", label: "Dukungan", icon: Headphones, iconCls: "" },
];

export function Navbar({ variant = "transparent" }: Props) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    getMeApi()
      .then(setUser)
      .catch(() => setUser(null));
  }, []);

  useEffect(() => {
    if (variant === "solid") return;
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  const solid = variant === "solid" || isScrolled;
  const posCls = variant === "solid" ? "sticky top-0" : "fixed top-0 left-0 right-0";
  const barCls = solid ? "bg-white text-slate-800 shadow-sm" : "bg-slate-900/35 text-white backdrop-blur-sm";

  return (
    <header className={`${posCls} z-50 transition-all duration-300`}>
      <NavbarTopBar isGuest={!user} scrolled={solid} />
      <nav className={`transition-colors duration-300 ${barCls}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="relative h-11 w-44 shrink-0">
            <img src="/cutiwisata-horizontal-white-1.png" alt="CutiWisata" className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`} />
            <img src="/cutiwisata-logo-horizontal-color%203.png" alt="CutiWisata" className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`} />
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {CENTER_LINKS.map(({ href, label, icon: Icon, iconCls }) => (
              <Link key={label} href={href} className="inline-flex items-center gap-2 text-sm font-semibold hover:opacity-80">
                <Icon className={`h-4 w-4 ${iconCls || (solid ? "text-slate-700" : "text-white")}`} />
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link href="#" aria-label="Notifikasi" className="hidden rounded-full p-2 hover:bg-black/10 sm:inline-flex">
                  <Bell className="h-5 w-5 text-orange-400" />
                </Link>
                <Link href="#" aria-label="Wishlist" className="hidden rounded-full p-2 hover:bg-black/10 sm:inline-flex">
                  <Heart className="h-5 w-5 text-rose-500" />
                </Link>
                <Link href="/bookings" aria-label="Pesanan" className="rounded-full p-2 hover:bg-black/10">
                  <ShoppingBag className={`h-5 w-5 ${solid ? "text-teal-700" : "text-teal-300"}`} />
                </Link>
                <UserAvatarMenu user={user} onLoggedOut={() => setUser(null)} />
              </>
            ) : (
              <div className="hidden items-center gap-2.5 sm:flex">
                <Link href="/user/login" className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-teal-900 hover:bg-slate-200">
                  Masuk
                </Link>
                <Link href="/user/register" className="rounded-lg bg-teal-900 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800">
                  Daftar
                </Link>
              </div>
            )}
            <button type="button" onClick={() => setMobileOpen((v) => !v)} className="rounded-lg p-2 md:hidden" aria-label="Menu">
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="space-y-2 border-t border-slate-200/20 bg-white px-4 py-4 text-slate-800 shadow-lg md:hidden">
            {CENTER_LINKS.map(({ href, label }) => (
              <Link key={label} href={href} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100">
                {label}
              </Link>
            ))}
            <Link href="/tenant/register" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-medium text-teal-700 hover:bg-slate-100">
              Jadi Mitra KSO CutiWisata
            </Link>
            {!user && (
              <div className="flex gap-2 pt-2">
                <Link href="/user/login" className="flex-1 rounded-lg bg-slate-100 py-2 text-center text-sm font-semibold text-teal-900">
                  Masuk
                </Link>
                <Link href="/user/register" className="flex-1 rounded-lg bg-teal-900 py-2 text-center text-sm font-semibold text-white">
                  Daftar
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
