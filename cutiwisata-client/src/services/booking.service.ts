const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

function devHeaders(): HeadersInit {
  if (process.env.NEXT_PUBLIC_USE_MOCK_AUTH === "true") {
    return { "x-mock-user-id": "11111111-1111-4111-8111-111111111111" };
  }
  {
    return {};
  }
}

export async function createReservationApi(payload: {
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  guestQty: number;
}) {
  const res = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...devHeaders() },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "gagal membuat reservasi");
  return json.data;
}

export async function fetchBookingByIdApi(id: string) {
  const res = await fetch(`${API_URL}/bookings/${id}`, {
    headers: { ...devHeaders() },
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Pesanan tidak ditemukan");
  return json.data;
}

export async function uploadPaymentProofApi(bookingId: string, file: File) {
  const formData = new FormData();
  formData.append("paymentProof", file);

  const res = await fetch(`${API_URL}/bookings/${bookingId}/payment-proof`, {
    method: "PATCH",
    headers: { ...devHeaders() },
    body: formData,
  });
  const json = await res.json();
  if (!res.ok)
    throw new Error(json.message || "Gagal mengunggah bukti pembayaran");
  return json.data;
}

export async function fetchRoomCheckoutInfoApi(roomTypeId: string) {
  const res = await fetch(`${API_URL}/bookings/room-info/${roomTypeId}`, {
    headers: { ...devHeaders() },
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Gagal memuat detail unit.");
  return json.data;
}

export async function fetchMyBookingsApi(params?: {
  status?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  page?: string;
}) {
  const query = new URLSearchParams();
  if (params?.status && params.status !== "ALL")
    query.set("status", params.status);
  if (params?.search) query.set("search", params.search);
  if (params?.startDate) query.set("startDate", params.startDate);
  if (params?.endDate) query.set("endDate", params.endDate);
  if (params?.page) query.set("page", params.page);
  query.set("limit", "2");

  const res = await fetch(`${API_URL}/bookings/me?${query.toString()}`, {
    headers: { ...devHeaders() },
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Gagal memuat daftar pesanan.");
  return {
    items: json.data ?? [],
    pagination: json.pagination ?? {
      page: 1,
      limit: 5,
      totalItems: 0,
      totalPages: 1,
    },
  };
}

export async function cancelBookingApi(bookingIdentifier: string) {
  const res = await fetch(`${API_URL}/bookings/${bookingIdentifier}/cancel`, {
    method: "PATCH",
    headers: { ...devHeaders() },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Gagal membatalkan pesanan.");
  return json.data;
}
