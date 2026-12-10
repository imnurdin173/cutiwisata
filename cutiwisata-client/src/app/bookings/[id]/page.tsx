// cutiwisata-client/src/app/bookings/[id]/page.tsx
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { BookingDetailContent } from "@/components/booking/detail/Content";

interface BookingDetailPageProps {
  params: Promise<{ id: string }>;
}

function BookingDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-44 w-full rounded-2xl" />
      <Skeleton className="h-48 w-full rounded-2xl" />
      <Skeleton className="h-44 w-full rounded-2xl" />
    </div>
  );
}

export default function BookingDetailPage({ params }: BookingDetailPageProps) {
  return (
    <div className="max-w-3xl mx-auto p-4 space-y-5">
      <div>
        <Link
          href="/bookings"
          className="inline-flex items-center gap-2 h-11 px-3 -ml-3 text-base font-medium text-muted-foreground hover:text-foreground rounded-xl transition"
        >
          <ArrowLeft className="size-5" />
          Kembali ke Daftar Pesanan
        </Link>
      </div>

      <Suspense fallback={<BookingDetailSkeleton />}>
        <BookingDetailContent params={params} />
      </Suspense>
    </div>
  );
}