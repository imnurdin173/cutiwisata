import { fetchMyBookingsApi } from "@/services/booking.service";
import { BookingHistoryCard } from "./BookingHistoryCard";
import { BookingPagination } from "./filters/Pagination"; 

export interface BookingSearchParams {
  status?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  page?: string;
}

export async function BookingListSection({
  searchParams,
}: {
  searchParams: Promise<BookingSearchParams>;
}) {
  const filters = await searchParams;
  const { items, pagination } = await fetchMyBookingsApi(filters);

  if (!items.length) {
    return (
      <div className="rounded-2xl border p-8 text-center space-y-2">
        <p className="text-lg font-semibold">Belum ada pesanan yang sesuai.</p>
        <p className="text-base text-muted-foreground">
          Coba ubah filter status, kata kunci, atau rentang tanggal transaksi
          Anda.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item: any) => (
        <BookingHistoryCard key={item.id} booking={item} />
      ))}

      <BookingPagination
        currentPage={pagination.page}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalItems}
      />
    </div>
  );
}
