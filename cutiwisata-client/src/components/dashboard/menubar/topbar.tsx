import Image from "next/image";
import { Bell, ChevronDown, Search } from "lucide-react";
import Clock from "../clock";
import ProfileTopbar from "./profileTopbar";

export default function TopbarDashboard() {
    return (
        <header className="hidden md:flex h-14 items-center justify-between shadow-lg bg-white px-4">
            <p className="text-md font-semibold">Cutiwisata Tenant Management System</p>
            <Clock />
            <div className="flex items-center gap-4">
                <button type="button" aria-label="Cari">
                    <Search size={16} />
                </button>
                <button type="button" aria-label="Notifikasi">
                    <Bell size={16} />
                </button>
                <ProfileTopbar name="Tenant Profile" avatarSrc="/Avatar-tenant-kangasep.png" />
            </div>
        </header>
    )
}