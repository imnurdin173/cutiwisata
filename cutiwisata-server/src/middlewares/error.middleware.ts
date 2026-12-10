import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/appError";
import { errorResponse } from "../utils/response";

export const globalErrorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    return errorResponse(res, err.statusCode, err.message);
  }
  if (err instanceof ZodError) {
    const details = err.issues.map((i) => ({ field: i.path.join("."), message: i.message }));
    return errorResponse(res, 400, "Validasi input gagal", details);
  }
  if (process.env.NODE_ENV !== "production") {
    console.error("[AUTH 500 ERROR]:", err);
  }
  return errorResponse(res, 500, "Terjadi kesalahan pada server");
};
