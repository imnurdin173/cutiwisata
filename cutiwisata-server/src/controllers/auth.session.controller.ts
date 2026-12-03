import type { Request, Response } from "express";
import { emailOnlySchema, loginSchema, resetPasswordSchema } from "../validations/auth.validation";
import { confirmPasswordReset, getCurrentUser, loginByRole, requestPasswordReset } from "../services/auth.session.service";
import { validateActiveToken } from "../services/auth.token.service";
import { clearAuthCookie, setAuthCookie } from "../utils/cookie";
import { successResponse } from "../utils/response";
import { AppError } from "../utils/appError";

export const loginUser = async (req: Request, res: Response) => {
  const input = loginSchema.parse(req.body);
  const { token, user } = await loginByRole(input, "USER");
  setAuthCookie(res, token);
  return successResponse(res, 200, "Berhasil masuk sebagai Wisatawan", user);
};

export const loginTenant = async (req: Request, res: Response) => {
  const input = loginSchema.parse(req.body);
  const { token, user } = await loginByRole(input, "TENANT");
  setAuthCookie(res, token);
  return successResponse(res, 200, "Berhasil masuk sebagai Tenant", user);
};

export const logout = async (_req: Request, res: Response) => {
  clearAuthCookie(res);
  return successResponse(res, 200, "Berhasil keluar");
};

export const getMe = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(401, "Silakan login terlebih dahulu");
  const user = await getCurrentUser(req.user.userId);
  return successResponse(res, 200, "Data sesi pengguna", user);
};

export const forgotPassword = async (req: Request, res: Response) => {
    const {email} = emailOnlySchema.parse(req.body)
    await requestPasswordReset(email)
    return successResponse(res, 200, "Link atur ulang kata sandi telah dikirim ke email Anda")
}

export const checkResetToken = async (req: Request, res: Response) => {
    const token = String(req.query.token ?? "")
    await validateActiveToken(token, "RESETPASSWORD")
    return successResponse(res, 200, "Token reset kata sandi valid")
}

export const resetPassword = async (req: Request, res: Response) => {
    const input = resetPasswordSchema.parse(req.body)
    await confirmPasswordReset(input)
    clearAuthCookie(res)
    return successResponse(res, 200, "Kata sandi telah diperbarui, silakan login kembali")
}