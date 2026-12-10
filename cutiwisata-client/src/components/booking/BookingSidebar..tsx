import React from "react";

export default function BookingSidebar() {
  return (
    <aside className="hidden md:flex w-50 shrink-0 flex-col">
      <div
        className="flex-1 space-y-0.5 py-2 text-sm bg-teal-50 rounded-md p-4"
        aria-label="menubar Bookings"
      >
        <div className="py-2">
          <h3 className="font-bold">Sort Terbaru/Terlama</h3>
        </div>
                <div className="py-2">
          <h3 className="font-bold">Filter lokasi</h3>
        </div>

        <div className="py-2">
          <h3 className="font-bold">Kotak Masuk</h3>
        </div>
        <div className="py-2">
          <h3 className="font-bold">Pemesanan</h3>
        </div>
        <div className="py-2">
          <h3 className="font-bold">Pusat Bantuan</h3>
        </div>
      </div>
    </aside>
  );
}
