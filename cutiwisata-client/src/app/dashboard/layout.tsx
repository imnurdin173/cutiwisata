import MascotSides from "@/components/dashboard/menubar/menubar-3XL-mascot";
import MobileNav from "@/components/dashboard/menubar/mobileNav";
import SidebarDashboard from "@/components/dashboard/menubar/sidebar";
import TopbarDashboard from "@/components/dashboard/menubar/topbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Dashboard Tenant Management System",
    template: "%s - Dashboard Tenant | Cutiwisata",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[linear-gradient(to_right,var(--color-teal-950)_50%,var(--color-slate-100)_50%)]">
        <MascotSides />
        
      <div className="mx-auto flex min-h-screen w-full max-w-screen-3xl">
        <SidebarDashboard />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopbarDashboard />
          <main className="flex-1 p-4 bg-slate-100 pb-24 md:pb-4">{children}</main>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
