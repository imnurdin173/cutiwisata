import type { Request, Response } from "express";
import { completeTenantProfileSchema, googleAuthSchema } from "../validations/auth.validation";
import { loginWithGoogle, saveGoogleTenantProfile } from "../services/auth.google.service";
import { setAuthCookie } from "../utils/cookie";
import { successResponse } from "../utils/response";
import { AppError } from "../utils/appError";

export const googleAuth = async (req: Request, res: Response) => {
  const input = googleAuthSchema.parse(req.body);
  const { token, needsTenantProfile, user } = await loginWithGoogle(input);
  setAuthCookie(res, token);
  return successResponse(res, 200, "Berhasil masuk dengan Google", {
    user,
    needsTenantProfile,
  });
};

export const completeTenantProfile = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, "Silakan login terlebih dahulu");
  const input = completeTenantProfileSchema.parse(req.body);
  const profile = await saveGoogleTenantProfile(req.user.userId, input);
  return successResponse(res, 201, "Profil bisnis Tenant berhasil disimpan", profile);
};
