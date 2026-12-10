import { Request, Response } from "express";
import { z, ZodError } from "zod";
import * as bookingService from "../services/booking.service";
import { uploadBufferToCloudinary } from "../utils/cloudinary.util";
import { AppError } from "../utils/appError";
import { successResponse } from "../utils/response";
import { BookingStatus } from "../generated/prisma/enums";

const createBookingSchema = z.object({
  roomTypeId: z
    .string({ error: "roomTypeId wajib dikirim." })
    .min(1, "roomTypeId tidak boleh kosong."),
  checkIn: z.coerce.date({ error: "Tanggal checkIn tidak valid." }),
  checkOut: z.coerce.date({ error: "Tanggal checkOut tidak valid." }),
  guestQty: z.coerce.number().int().min(1, "Jumlah tamu minimal 1 orang."),
});

function formatErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ZodError) {
    const first = err.issues[0];
    return `${first?.path.join(".") || "input"}: ${first?.message || fallback}`;
  }
  return err instanceof Error ? err.message : fallback;
}

const bookingIdParamSchema = z.object({
  id: z.string().min(1, "ID pesanan wajib diisi."),
});

export async function handleCreateBooking(req: Request, res: Response) {
  try {
    console.log(
      "[POST /api/bookings] headers:",
      req.headers["content-type"],
      "body:",
      req.body,
    );

    if (!req.user?.isVerified) {
      return res.status(403).json({ message: "Akun belum terverifikasi." });
    }
    if (!req.body || typeof req.body !== "object") {
      return res
        .status(400)
        .json({
          message:
            "Request body kosong. Pastikan app.use(express.json()) aktif.",
        });
    }

    const parsed = createBookingSchema.parse(req.body);
    const data = await bookingService.createReservation({
      userId: req.user.userId,
      ...parsed,
    });

    res.status(201).json({ message: "Reservasi berhasil dibuat.", data });
  } catch (err: unknown) {
    res.status(400).json({
      message: formatErrorMessage(err, "Gagal membuat reservasi."),
    });
  }
}

export async function handleGetBooking(req: Request, res: Response) {
  try {
    const { id } = bookingIdParamSchema.parse(req.params);
    const data = await bookingService.getBookingDetail(id, req.user!.userId);
    res.json({ data });
  } catch (err: unknown) {
    res.status(404).json({
      message: formatErrorMessage(err, "Pesanan tidak ditemukan."),
    });
  }
}

export async function handleUploadProof(req: Request, res: Response) {
  try {
    if (!req.file)
      return successResponse(res, 400, "File bukti pembayaran wajib diunggah");
    const { id } = bookingIdParamSchema.parse(req.params);
    const imageUrl = await uploadBufferToCloudinary(req.file.buffer);
    const data = await bookingService.uploadBookingPaymentProof(
      id,
      req.user!.userId,
      imageUrl,
    );
    return successResponse(res, 200, "Bukti pembayaran berhasil dikirim", data);
  } catch (err: unknown) {
    res.status(400).json({
      message: formatErrorMessage(err, "Gagal mengunggah bukti pembayaran."),
    });
  }
}

export async function handleGetRoomCheckoutInfo(req: Request, res: Response) {
  try {
    const roomTypeId = String(req.params.roomTypeId);
    const room = await bookingService.getRoomCheckoutInfo(roomTypeId);
    res.json({ data: room });
  } catch (err: unknown) {
    res.status(404).json({
      message: err instanceof Error ? err.message : "Kamar tidak ditemukan.",
    });
  }
}

export async function handleGetMyBookings(req: Request, res: Response) {
  try {
    const userId = req.user?.userId || req.user?.userId;
    if (!userId)
      return res.status(401).json({ message: "Sesi pengguna tidak valid." });

    const statusParam = req.query.status as string | undefined;
    const search = (req.query.search as string | undefined)?.trim();
    const startDateRaw = req.query.startDate as string | undefined;
    const endDateRaw = req.query.endDate as string | undefined;
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 5);

    const validStatus =
      statusParam &&
      Object.values(BookingStatus).includes(statusParam as BookingStatus)
        ? (statusParam as BookingStatus)
        : undefined;

    const result = await bookingService.getUserBookings({
      userId,
      page,
      limit,
      ...(validStatus ? { status: validStatus } : {}),
      ...(search ? { search } : {}),
      ...(startDateRaw ? { startDate: new Date(startDateRaw) } : {}),
      ...(endDateRaw ? { endDate: new Date(endDateRaw) } : {}),
    });

    return res.json({ data: result.items, pagination: result.pagination });
  } catch (err: unknown) {
    return res.status(400).json({
      message: formatErrorMessage(err, "Gagal memuat daftar pesanan."),
    });
  }
}

export async function handleCancelBooking(req: Request, res: Response) {
  try {
    const userId = req.user?.userId || req.user?.userId;
    const { id } = bookingIdParamSchema.parse(req.params);
    const data = await bookingService.cancelUserBooking(id, userId!);
    return res.json({ message: "Pesanan berhasil dibatalkan.", data });
  } catch (err: unknown) {
    return res.status(400).json({
      message: formatErrorMessage(err, "Gagal membatalkan pesanan."),
    });
  }
}
