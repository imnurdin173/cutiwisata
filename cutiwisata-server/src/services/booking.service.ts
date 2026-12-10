import {
  BookingStatus,
  CancelledBy,
  PaymentMethod,
  PaymentVerificationStatus,
  Prisma,
  PrismaClient,
} from "../generated/prisma/client";
import { addHours, endOfDay, format, startOfDay } from "date-fns";
import { calculatorBookingPrice } from "../utils/bookingCalculator.util";
import { PrismaPg } from "@prisma/adapter-pg";
import { prisma } from "../lib/prisma";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function createReservation(params: {
  userId: string;
  roomTypeId: string;
  checkIn: Date;
  checkOut: Date;
  guestQty: number;
}) {
  if (params.checkOut <= params.checkIn)
    throw new Error("Tanggal Checkout harus setelah tanggal Checkin");
  const room = await prisma.roomType.findFirst({
    where: { id: params.roomTypeId, deletedAt: null },
    include: { peakSeasonRates: { include: { dates: true } } },
  });
  if (!room) throw new Error("Tipe kamar atau paket tidak ditemukan");
  if (params.guestQty > room.capacity)
    throw new Error(`Kapasitas maksimal ${room.capacity} tamu`);
  await ensureRoomAvailable(
    room.id,
    room.totalUnits,
    params.checkIn,
    params.checkOut,
  );
  const { nights, roomTotal, dailyBreakdown } = calculatorBookingPrice(
    Number(room.basePrice),
    params.checkIn,
    params.checkOut,
    room.peakSeasonRates,
  );

  return prisma.booking.create({
    data: {
      bookedNumber: `CW-${format(new Date(), "yyyyMMdd")}-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: params.userId,
      roomTypeId: room.id,
      checkIn: params.checkIn,
      checkOut: params.checkOut,
      nights,
      guestQty: params.guestQty,
      roomTotal,
      discountAmount: 0,
      totalPrice: roomTotal,
      priceBreakdown: { nights, dailyBreakdown },
      status: BookingStatus.WAITING_PAYMENT,
      paymentMethod: PaymentMethod.MANUAL_TRANSFER,
      paymentDeadline: addHours(new Date(), 1),
    },
  });
}

async function ensureRoomAvailable(
  roomTypeId: string,
  totalUnits: number,
  checkIn: Date,
  checkOut: Date,
) {
  const blocked = await prisma.roomAvailability.findFirst({
    where: {
      roomTypeId,
      isAvailable: false,
      date: { gte: checkIn, lt: checkOut },
    },
  });
  if (blocked)
    throw new Error("Kamar tidak tersedia pada tanggal yang dipilih.");

  const activeBookings = await prisma.booking.count({
    where: {
      roomTypeId,
      status: {
        in: [
          BookingStatus.WAITING_PAYMENT,
          BookingStatus.WAITING_CONFIRMATION,
          BookingStatus.CONFIRMED,
        ],
      },
      checkIn: { lt: checkOut },
      checkOut: { gt: checkIn },
    },
  });
  if (activeBookings >= totalUnits)
    throw new Error("Stok kamar pada tanggal tersebut sudah penuh.");
}

export async function getBookingDetail(identifier: string, userId: string) {
  await cancelExpiredBookings(userId);
  const whereClause = UUID_REGEX.test(identifier)
    ? { id: identifier }
    : { bookedNumber: identifier };

  const booking = await prisma.booking.findUnique({
    where: whereClause,
    include: {
      roomType: {
        include: {
          property: {
            include: { tenant: true, media: { where: { isPrimary: true } } },
          },
        },
      },
      paymentProofs: { orderBy: { uploadedAt: "desc" } },
    },
  });

  if (!booking || booking.userId !== userId) {
    throw new Error("Pesanan tidak ditemukan.");
  }
  return booking;
}

export async function uploadBookingPaymentProof(
  identifier: string,
  userId: string,
  imageUrl: string
) {
  const whereClause = UUID_REGEX.test(identifier)
    ? { id: identifier }
    : { bookedNumber: identifier };

  const booking = await prisma.booking.findUnique({ where: whereClause });
  if (!booking || booking.userId !== userId) throw new Error("Akses pesanan ditolak.");
  if (booking.status !== BookingStatus.WAITING_PAYMENT) throw new Error("Status pesanan tidak valid.");
  if (new Date() > booking.paymentDeadline) throw new Error("Batas waktu pembayaran 1 jam telah habis.");

  return prisma.$transaction(async (tx) => {
    await tx.paymentProof.create({
      data: {
        bookingId: booking.id,
        imageUrl,
        status: PaymentVerificationStatus.PENDING,
      },
    });
    return tx.booking.update({
      where: { id: booking.id },
      data: { status: BookingStatus.WAITING_CONFIRMATION },
    });
  });
}

export async function getRoomCheckoutInfo(roomTypeId: string) {
  const room = await prisma.roomType.findFirst({
    where: { id: roomTypeId, deletedAt: null },
    include: {
      property: { include: { media: { where: { isPrimary: true }, take: 1 } } },
      peakSeasonRates: { include: { dates: true } },
    },
  });
  if (!room) throw new Error("Unit kamar atau paket tidak ditemukan.");
  return room;
}

export async function cancelUserBooking(identifier: string, userId: string) {
  const whereClause = UUID_REGEX.test(identifier)
    ? { id: identifier }
    : { bookedNumber: identifier };

  const booking = await prisma.booking.findUnique({ where: whereClause });
  if (!booking || booking.userId !== userId) {
    throw new Error("Pesanan tidak ditemukan.");
  }
  if (booking.status !== BookingStatus.WAITING_PAYMENT) {
    throw new Error("Hanya pesanan yang belum dibayar yang dapat dibatalkan.");
  }

  return prisma.booking.update({
    where: { id: booking.id },
    data: {
      status: BookingStatus.CANCELLED,
      cancelledAt: new Date(),
      cancelledBy: CancelledBy.USER,
      cancelReason: "Dibatalkan oleh pengguna sebelum pembayaran.",
    },
  });
}

export async function getUserBookings(params: {
  userId: string;
  status?: BookingStatus | undefined;
  search?: string | undefined;
  startDate?: Date | undefined;
  endDate?: Date | undefined;
  page?: number | undefined;
  limit?: number | undefined;
}) {
  const page = Math.max(1, params.page || 1);
  const limit = Math.min(50, Math.max(1, params.limit || 5));
  const skip = (page - 1) * limit;

  await cancelExpiredBookings(params.userId);

  const whereClause = {
    userId: params.userId,
    ...(params.status ? { status: params.status } : {}),
    ...(params.startDate || params.endDate
      ? {
          createdAt: {
            ...(params.startDate ? { gte: startOfDay(params.startDate) } : {}),
            ...(params.endDate ? { lte: endOfDay(params.endDate) } : {}),
          },
        }
      : {}),
    ...(params.search
      ? {
          OR: [
            { bookedNumber: { contains: params.search, mode: "insensitive" as const } },
            {
              roomType: {
                property: { name: { contains: params.search, mode: "insensitive" as const } },
              },
            },
          ],
        }
      : {}),
  };

  const [items, totalItems] = await prisma.$transaction([
    prisma.booking.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      include: {
        roomType: {
          include: {
            property: {
              include: { media: { where: { isPrimary: true }, take: 1 } },
            },
          },
        },
      },
    }),
    prisma.booking.count({ where: whereClause }),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / limit)),
    },
  };
}

export async function cancelExpiredBookings(userId?: string) {
  return prisma.booking.updateMany({
    where: {
      ...(userId ? { userId } : {}),
      status: BookingStatus.WAITING_PAYMENT,
      paymentDeadline: { lt: new Date() },
    },
    data: {
      status: BookingStatus.CANCELLED,
      cancelledAt: new Date(),
      cancelledBy: CancelledBy.SYSTEM,
      cancelReason: "Batas waktu pembayaran 1 jam telah habis.",
    },
  });
}