"use client";
import Image from "next/image";
import Link from 'next/link';
import SidebarItem from "./sidebarItem";
import { NAV_ITEMS_TENANT } from "@/data/dashboard/sidebarNavTenant";

export default function SidebarDashboard() {
  return (
    <aside className="hidden w-75 shrink-0 flex-col bg-teal-950 md:flex">
        <div className="flex h-14 items-center bg-yellow px-3">
            <Link href="/dashboard">
            <Image src="/cutiwisata-wordmark-white-1.png" alt="Cutiwisata Logo" width={120} height={32} priority />
        </Link>
        </div>
        <nav className="flex-1 space-y-0.5 py-2" aria-label="Menu Utama Dashboard Tenant">
            {NAV_ITEMS_TENANT.map((item) => (
                <SidebarItem key={item.label} item={item} />
            ))}
        </nav>
    </aside>
  )
}
