import { prisma } from "../config/prisma";
import { env } from "../config/env";
import type { Role, TokenType } from "../generated/prisma/enums";
import { AppError } from "../utils/appError";
import { generateRandomToken, hashToken } from "../utils/token";
import { sendActionEmail } from "../utils/mailer";

const ONE_HOUR_MS = 60 * 60 * 1000;

export const createVerificationToken = async (userId: string, type: TokenType) => {
  await prisma.verificationToken.updateMany({
    where: { userId, type, usedAt: null },
    data: { usedAt: new Date() },
  });
  const { rawToken, tokenHash } = generateRandomToken();
  const expiresAt = new Date(Date.now() + ONE_HOUR_MS);
  await prisma.verificationToken.create({
    data: { userId, type, tokenHash, expiresAt },
  });
  return rawToken;
};

export const sendVerifyEmailLink = async (email: string, role: Role, rawToken: string) => {
  const params = new URLSearchParams({ token: rawToken, role, email });
  const url = `${env.appUrl}/verify-email?${params.toString()}`;
  await sendActionEmail(email, "Verifikasi Akun CutiWisata", "Selamat Datang di CutiWisata", url, "Verifikasi & Buat Kata Sandi");
};

export const validateActiveToken = async (rawToken: string, type: TokenType) => {
  const tokenHash = hashToken(rawToken);
  const record = await prisma.verificationToken.findUnique({
    where: { tokenHash },
    include: { user: true },
  });
  if (!record || record.type !== type) throw new AppError(400, "Token tidak valid");
  if (record.usedAt) throw new AppError(400, "Token sudah pernah digunakan");
  if (record.expiresAt < new Date()) throw new AppError(400, "Token sudah melewati 1 jam atau sudah kadaluwarsa");
  return record;
};

export const sendResetPasswordLink = async (email: string, rawToken: string) => {
  const params = new URLSearchParams({token: rawToken})
  const url = `${env.appUrl}/reset-password?${params.toString()}`
  await sendActionEmail(
    email,
    "Atur Ulang Kata Sandi CutiWisata",
    "Permintaan Atur Ulang Kata Sandi",
    url,
    "Buat Kata Sandi Baru"
  )
}

export const sendChangeEmailLink = async (newEmail: string, rawToken: string) => {
  const params = new URLSearchParams({token: rawToken})
  const url = `${env.appUrl}/verify-change-email?${params.toString()}`
  await sendActionEmail(
    newEmail,
    "Verifikasi Perubahan Email CutiWisata",
    "Konfirmasi Email Baru Kamu",
    url,
    "Verifikasi Email Baru"
  )
}