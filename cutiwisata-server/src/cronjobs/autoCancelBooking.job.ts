import cron from "node-cron";
import {prisma} from "../lib/prisma";
import { BookingStatus, CancelledBy } from "../generated/prisma/enums";

export function startAutoCancelBookingJob() {
    cron.schedule("*****", async() => {
        await prisma.booking.updateMany({
            where: {
                status: BookingStatus.WAITING_PAYMENT,
                paymentDeadline: {lt: new Date() }
            },
            data: {
                status: BookingStatus.CANCELLED,
                cancelledAt: new Date(),
                cancelledBy: CancelledBy.SYSTEM,
                cancelReason: "Batas waktu unggah bukti pembayaran selama 1 jam telah habis "
            },
        });
    });
}