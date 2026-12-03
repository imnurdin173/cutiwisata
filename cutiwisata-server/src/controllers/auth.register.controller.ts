import type { Request, Response } from "express";
import { emailOnlySchema, verifyTenantSchema, verifyUserSchema } from "../validations/auth.validation";
import { registerByEmail, resendVerification, verifyTenantAndSetPassword, verifyUserAndSetPassword } from "../services/auth.register.service";
import { validateActiveToken } from "../services/auth.token.service";
import { successResponse } from "../utils/response";

export const registerUser = async (req: Request, res: Response) => {
  const { email } = emailOnlySchema.parse(req.body);
  await registerByEmail(email, "USER");
  return successResponse(res, 201, "Link verifikasi telah dikirim ke email Anda");
};

export const registerTenant = async (req: Request, res: Response) => {
  const { email } = emailOnlySchema.parse(req.body);
  await registerByEmail(email, "TENANT");
  return successResponse(res, 201, "Link verifikasi Tenant telah dikirim ke email anda");
};

export const resendVerifyEmail = async (req: Request, res: Response) => {
  const { email } = emailOnlySchema.parse(req.body);
  await resendVerification(email);
  return successResponse(res, 200, "Link verifikasi baru telah dikirim ke email anda");
};

export const checkVerifyToken = async (req: Request, res: Response) => {
  const token = String(req.query.token ?? "");
  const record = await validateActiveToken(token, "VERIFYEMAIL");
  return successResponse(res, 200, "Token valid", {
    email: record.user.email,
    role: record.user.role,
  });
};

export const verifyUserEmail = async (req: Request, res: Response) => {
    const input = verifyUserSchema.parse(req.body)
    await verifyUserAndSetPassword(input)
    return successResponse(res, 200, "Akun berhasil diverifikasi, silakan login")
}

export const verifyTenantEmail = async (req: Request, res: Response) => {
    const input = verifyTenantSchema.parse(req.body)
    await verifyTenantAndSetPassword(input)
    return successResponse(res, 200, "Akun Tenant berhasil diverifikasi, silakan login")
}

