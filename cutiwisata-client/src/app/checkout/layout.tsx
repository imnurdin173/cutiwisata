import PaymentNavbar from "@/components/payment/menubar/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Transactions",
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
      <div className="mx-auto flex min-h-screen w-full max-w-screen-4xl">
        <div className="flex min-w-0 flex-1 flex-col">
            <PaymentNavbar />
          <main className="flex-1 p-4 bg-slate-100 pb-24 md:pb-4">{children}</main>
        </div>
      </div>
  );
}
