import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma";
import type { Role } from "../generated/prisma/enums";
import { AppError } from "../utils/appError";
import type { verifyTenantInput, VerifyUserInput } from "../validations/auth.validation";
import { createVerificationToken, sendVerifyEmailLink, validateActiveToken } from "./auth.token.service";
import { email, input } from "zod";

export const registerByEmail = async (email: string, role: Role): Promise<void> => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new AppError(409, "Email sudah digunakan");

  const user = await prisma.user.create({
    data: { email, role, authProvider: "EMAIL", isVerified: false },
  });
  const rawToken = await createVerificationToken(user.id, "VERIFYEMAIL");
  await sendVerifyEmailLink(user.email, role, rawToken);
};

export const resendVerification = async (email: string): Promise<void> => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new AppError(404, "Email tidak ditemukan");
  if (user.isVerified) throw new AppError(400, "Akun sudah terverifikasi, silakan login");
  const rawToken = await createVerificationToken(user.id, "VERIFYEMAIL");
  await sendVerifyEmailLink(user.email, user.role, rawToken);
};

export const verifyUserAndSetPassword = async (input: VerifyUserInput): Promise<void> => {
  const record = await validateActiveToken(input.token, "VERIFYEMAIL");
  if (record.user.role !== "USER") throw new AppError(403, "Role token tidak sesuai");
  const passwordHash = await bcrypt.hash(input.password, 10);
  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { name: input.name, passwordHash, isVerified: true },
    }),
    prisma.verificationToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    }),
  ]);
};

export const verifyTenantAndSetPassword = async (input: verifyTenantInput): Promise<void> => {
  const record = await validateActiveToken(input.token, "VERIFYEMAIL");
  if (record.user.role !== "TENANT") throw new AppError(403, "Role token tidak sesuai");
  const passwordHash = await bcrypt.hash(input.password, 10);
  const { token: _t, password: _p, confirmPassword: _c, phone, ...profilData } = input;
  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { name: input.businessName, phone, passwordHash, isVerified: true },
    }),
    prisma.tenantProfile.create({ data: { userId: record.userId, ...profilData } }),
    prisma.verificationToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
  ]);
};
