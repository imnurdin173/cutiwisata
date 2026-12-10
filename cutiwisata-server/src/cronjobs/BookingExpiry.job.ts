import cron from "node-cron";
import { cancelExpiredBookings } from "../services/booking.service";

export function startBookingExpiryJob() {
  cron.schedule("* * * * *", async () => {
    try {
      const result = await cancelExpiredBookings();
      if (result.count > 0) {
        console.log(`[Cron] ${result.count} pesanan kedaluwarsa otomatis dibatalkan.`);
      }
    } catch (err) {
      console.error("[Cron] Gagal menjalankan pengecekan kedaluwarsa:", err);
    }
  });
}