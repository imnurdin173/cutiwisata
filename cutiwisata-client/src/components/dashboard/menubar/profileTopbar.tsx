"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LogOut, User } from "lucide-react";

interface ProfileDropdownProps {
  name: string;
  avatarSrc: string;
}

export default function ProfileTopbar({
  name,
  avatarSrc,
}: ProfileDropdownProps) {
  // const handleLogout = () => {

  // }

  return (
    <div className="group relative">
      <button
        type="button"
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-md px-1 py-1 hover:bg-slate-100"
      >
        <Image
          src="/Avatar-tenant-kangasep.png"
          alt="Foto Profil Tenant"
          width={28}
          height={28}
          className="rounded-full"
        />
        <span className="max-w-28 text-md truncate font-semibold">Kang Asep</span>
        <ChevronDown
          size={14}
          className="text-slate-400 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
          aria-hidden
        />
      </button>

      <div
        role="menu"
        className="invisible absolute right-0 top-full z-20 w-44 pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        <div className="overflow-hidden rounded-md bg-white py-1 shadow-lg">
          <Link
            href="/dashboard/profile"
            role="menuitem"
            className="flex items-center gap-2 px-3 py-2 text-md hover:bg-slate-100"
          >
            <User size={14} aria-hidden />
            Lihat Profil
          </Link>
          <button
            type="button"
            role="menuitem"
            className="flex w-full items-center gap-2 px-3 py-2 text-md text-red-600 hover:bg-red-50"
          >
            <LogOut size={14} aria-hidden />
            Keluar
          </button>
        </div>
      </div>
    </div>
  );
}
