import BookingSidebar from "@/components/booking/BookingSidebar.";
import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Metadata } from "next";
import { Skeleton } from "@/components/ui/skeleton";
import { BookingFilterBar } from "@/components/booking/filters/FilterBar";
import {
  BookingListSection,
  type BookingSearchParams,
} from "@/components/booking/BookingListSection";
import PaymentNavbar from "@/components/payment/menubar/Navbar";

export const metadata: Metadata = {
  title: "Daftar Pesanan Saya",
};

interface BookingsPageProps {
  searchParams: Promise<BookingSearchParams>;
}

function BookingListSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-48 w-full rounded-2xl" />
      <Skeleton className="h-48 w-full rounded-2xl" />
    </div>
  );
}

export default async function BookingsListPage({
  searchParams,
}: BookingsPageProps) {
  return (
    <div id="bookingsList" className="bg-slate-100 min-h-screen">
      <PaymentNavbar />
      <div className="md:flex max-w-5xl 3xl:max-w-7xl mx-auto p-4 mt-4 space-y-6 gap-5">
        <BookingSidebar />
        <div className="flex-1 bg-white rounded-lg border border-slate-100">
          <section className="p-4 ">
            <div>
              <h1 className="text-2xl font-bold py-4">Daftar Pesanan</h1>
            </div>
            <div className="md:flex flex-wrap items-center justify-between p-1">
              <Suspense
                fallback={<Skeleton className="h-10 w-full rounded-2xl" />}
              >
                <BookingFilterBar />
              </Suspense>
            </div>
            <Suspense fallback={<BookingListSkeleton />}>
              <BookingListSection searchParams={searchParams} />
            </Suspense>
          </section>
        </div>
      </div>
    </div>
  );
}
