import type { Request, Response } from "express";
import { changeUserPassword, updateProfileData, updateUserAvatar, requestEmailChange, confirmEmailChange } from "../services/profile.service";
import { AppError } from "../utils/appError";
import { successResponse } from "../utils/response";
import { changePasswordSchema, updateProfileSchema, changeEmailSchema, verifyChangeEmailSchema } from "../validations/profile.validation";
import { setAuthCookie } from "../utils/cookie";
import { signAccessToken } from "../utils/token";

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
  await changeUserPassword(req.user.userId, input);
  return successResponse(res, 200, "Kata sandi berhasil diperbarui");
};

export const requestChangeEmail = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, "Silakan login terlebih dahulu");
  const { newEmail } = changeEmailSchema.parse(req.body);
  const updated = await requestEmailChange(req.user.userId, newEmail);
  const token = signAccessToken({userId: updated.id, email: updated.email, role: updated.role, isVerified: false})
  setAuthCookie(res, token)
  return successResponse(res, 200, "Link verifikasi telah dikirim ke email baru kamu", updated)
};

export const confirmChangeEmail = async (req: Request, res: Response) => {
  const {token} = verifyChangeEmailSchema.parse(req.body)
  const updated = await confirmEmailChange(token)
  const accessToken = signAccessToken({userId: updated.id, email: updated.email, role: updated.role, isVerified: true})
  setAuthCookie(res, accessToken)
  return successResponse(res, 200, "Email berhasil diperbarui dan diverifikasi", updated)
}
