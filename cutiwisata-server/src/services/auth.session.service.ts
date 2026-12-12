import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma";
import type { Role } from "../generated/prisma/enums";
import { AppError } from "../utils/appError";
import { signAccessToken } from "../utils/token";
import type { LoginInput, ResetPasswordInput } from "../validations/auth.validation";
import { createVerificationToken, sendResetPasswordLink, validateActiveToken } from "./auth.token.service";

const USER_SAFE_SELECT = {
  id: true,
  name: true,
  email: true,
  phone: true,
  role: true,
  authProvider: true,
  isVerified: true,
  avatar: true,
  tenantProfile: true,
} as const;

const validateLoginUser = async (input: LoginInput, expectedRole: Role) => {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user || user.deletedAt) throw new AppError(401, "Email atau kata sandi salah");
  if (user.role !== expectedRole) throw new AppError(403, `Akun ini bukan akun ${expectedRole}`);
  if (user.authProvider === "GOOGLE" && !user.passwordHash) {
    throw new AppError(400, "Akun terdaftar via Google, silakan masuk dengan Google");
  }
  if (!user.passwordHash) throw new AppError(403, "Akun belum aktif, silakan cek email verifikasi");
  const isMatch = await bcrypt.compare(input.password, user.passwordHash);
  if (!isMatch) throw new AppError(401, "Email atau kata sandi salah");
  return user;
};

export const loginByRole = async (input: LoginInput, expectedRole: Role) => {
  const user = await validateLoginUser(input, expectedRole);
  const token = signAccessToken({ userId: user.id, email: user.email, role: user.role, isVerified: user.isVerified });
  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isVerified: user.isVerified,
    avatar: user.avatar,
  };
  return { token, user: safeUser };
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: USER_SAFE_SELECT });
  if (!user) throw new AppError(404, "Pengguna tidak ditemukkan");
  return user;
};

export const requestPasswordReset = async (email:string): Promise<void> => {
    const user = await prisma.user.findUnique({where: {email}})
    if (!user || user.deletedAt) throw new AppError (404, "Email tidak terdaftar")
    if (user.authProvider !== "EMAIL") {
        throw new AppError(400, "Reset kata sandi hanya berlaku untuk akun email")
    }
    if (!user.isVerified || !user.passwordHash) {
        throw new AppError(400, "Akun belum diverifikasi, silakan verifikasi email terlebih dahulu")
    }
    const rawToken = await createVerificationToken(user.id, "RESETPASSWORD")
    await sendResetPasswordLink(user.email, rawToken)
}

export const confirmPasswordReset = async (input: ResetPasswordInput): Promise<void> => {
    const record = await validateActiveToken(input.token, "RESETPASSWORD")
    const passwordHash = await bcrypt.hash(input.password, 10)
    await prisma.$transaction([
        prisma.user.update({where: {id: record.userId}, data: {passwordHash}}),
        prisma.verificationToken.update({where: {id:record.id}, data: {usedAt: new Date()}}),
    ])
}