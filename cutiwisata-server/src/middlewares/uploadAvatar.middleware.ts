import type { NextFunction, Request, Response } from "express";
import multer from "multer";
import { AppError } from "../utils/appError";

const MAX_AVATAR_BYTES = 1 * 1024 * 1024;
const ALLOWED_AVATAR_MIMES = ["image/jpeg", "image/png", "image/gif"];

const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_AVATAR_BYTES },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_AVATAR_MIMES.includes(file.mimetype)) {
      return cb(new AppError(400, "Format foto wajib .jpg, .jpeg, .png, atau .gif"));
    }
    cb(null, true);
  },
}).single("avatar");

export const uploadAvatarMiddleware = (req: Request, res: Response, next: NextFunction) => {
  avatarUpload(req, res, (err) => {
    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
      return next(new AppError(400, "Ukuran foto maksimal 1 MB"));
    }
    if (err) return next(err);
    next();
  });
};
