"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ClipboardList, Home, Layers, ScanLine, User } from 'lucide-react'; 

const MobileTABS = [
    {label: "Beranda", href:"/dashboard", icon: Home},
    {label: "properti", href:"/dashboard/properties", icon: Layers},
    {label: "Check", href: "/dashboard/attend-check", icon: ScanLine},
    {label: "Pesanan", href: "/dashboard/transactions", icon: ClipboardList},
    {label: "Saya", href:"/dashboard/myaccount", icon: User}
];

export default function MobileNav() {
    const pathname = usePathname();

    return(
        <nav
        aria-label="Menu Utama"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-slte-200 pb-[env(safe-area-inset-bottom)] md:hidden">
            <ul className="flex">
                {MobileTABS.map(({label, href, icon: Icon}) => {
                    const isActive = pathname === href;
                    return (
                        <li key={label} className="flex-1">
                            <Link
                            href={href}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex flex-col items-center gap-0.5 py-2 text-xs transition-colors ${isActive ? "font-semibold text-teal-950" : "text-slate-600"}`}>
                                <Icon size={24} aria-hidden strokeWidth={isActive ? 2.5 : 1.75} />
                                {label}
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}