import type { Request, Response } from "express";
import { changeUserPassword, updateProfileData, updateUserAvatar } from "../services/profile.service";
import { AppError } from "../utils/appError";
import { successResponse } from "../utils/response";
import { changePasswordSchema, updateProfileSchema } from "../validations/profile.validation";

export const updateProfile = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, "Silakan login terlebih dahulu");
  const input = updateProfileSchema.parse(req.body);
  const updated = await updateProfileData(req.user.userId, req.user.role, input);
  return successResponse(res, 200, "Profil berhasil diperbarui", updated);
};

export const uploadAvatar = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, "Silakan login terlebih dahulu");
  if (!req.file) throw new AppError(400, "File foto wajib dipilih");
  const updated = await updateUserAvatar(req.user.userId, req.file.buffer);
  return successResponse(res, 200, "Foto berhasil diperbarui", updated);
};

export const changePassword = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, "Silakan login terlebih dahulu");
  const input = changePasswordSchema.parse(req.body);
  await changeUserPassword(req.user.userId, input)
  return successResponse(res, 200, "Kata sandi berhasil diperbarui")
};
