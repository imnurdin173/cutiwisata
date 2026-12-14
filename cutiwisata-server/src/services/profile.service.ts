import { prisma } from "../config/prisma";
import bcrypt from "bcryptjs";
import type { Role } from "../generated/prisma/enums";
import { AppError } from "../utils/appError";
import { uploadBufferToCloudinary } from "../utils/cloudinary.util";
import type { ChangePasswordInput, UpdateProfileInput } from "../validations/profile.validation";
import { createVerificationToken, sendChangeEmailLink, validateActiveToken } from "./auth.token.service";

const PROFILE_SAFE_SELECT = {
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

const buildTenantData = (input: UpdateProfileInput) => ({
  ...(input.businessName !== undefined && { businessName: input.businessName }),
  ...(input.address !== undefined && { address: input.address }),
  ...(input.bankName !== undefined && { bankName: input.bankName }),
  ...(input.bankAccountNumber !== undefined && { bankAccountNumber: input.bankAccountNumber }),
  ...(input.bankAccountHolder !== undefined && { bankAccountHolder: input.bankAccountHolder }),
});

export const updateProfileData = async (userId: string, role: Role, input: UpdateProfileInput) => {
  const existing = await prisma.user.findUnique({ where: { id: userId }, include: { tenantProfile: true } });
  if (!existing || existing.deletedAt) throw new AppError(404, "Pengguna tidak ditemukkan");
  const userData = { name: input.name, ...(input.phone !== undefined && { phone: input.phone }) };
  const tenantData = buildTenantData(input);
  const shouldUpdateTenant = role === "TENANT" && existing.tenantProfile && Object.keys(tenantData).length > 0;

  if (shouldUpdateTenant) {
    await prisma.tenantProfile.update({ where: { userId }, data: tenantData });
  }
  return prisma.user.update({ where: { id: userId }, data: userData, select: PROFILE_SAFE_SELECT });
};

export const updateUserAvatar = async (userId: string, fileBuffer: Buffer) => {
  const avatarUrl = await uploadBufferToCloudinary(fileBuffer, "cutiwisata/avatars");
  return prisma.user.update({
    where: { id: userId },
    data: { avatar: avatarUrl },
    select: PROFILE_SAFE_SELECT,
  });
};

export const changeUserPassword = async (userId: string, input: ChangePasswordInput): Promise<void> => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.deletedAt) throw new AppError(404, "Pengguna tidak ditemukkan");
  if (user.authProvider !== "EMAIL" || !user.passwordHash) {
    throw new AppError(404, "Ganti kata sandi hanya berlaku untuk akun email");
  }
  const isMatch = await bcrypt.compare(input.currentPassword, user.passwordHash);
  if (!isMatch) throw new AppError(400, "Kata sandi saat ini salah");

  const passwordHash = await bcrypt.hash(input.newPassword, 10);
  await prisma.user.update({ where: { id: userId }, data: { passwordHash } });
};

export const requestEmailChange = async (userId: string, newEmail: string) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.deletedAt) throw new AppError(404, "Pengguna tidak ditemukkan");
  if (user.authProvider !== "EMAIL") throw new AppError(404, "Ganti email hanya berlaku untuk akun email");
  if (user.email === newEmail) throw new AppError(400, "Email baru tidak boleh sama dengan saat ini");

  const duplicate = await prisma.user.findFirst({
    where: { OR: [{ email: newEmail }, { pendingEmail: newEmail }], NOT: { id: userId } },
  });
  if (duplicate) throw new AppError(409, "Email sudah digunakan akun lain");

  const updated = await prisma.user.update({
     where: {id: userId},
     data: {pendingEmail: newEmail, isVerified: false},
     select: PROFILE_SAFE_SELECT
  })
  const rawToken = await createVerificationToken(userId, "CHANGEEMAIL")
  await sendChangeEmailLink(newEmail, rawToken)
  return updated
};

export const confirmEmailChange = async (rawToken: string) => {
  const record = await validateActiveToken(rawToken, "CHANGEEMAIL")
  const newEmail = record.user.pendingEmail
  if (!newEmail) throw new AppError(400, "Tidak ada permintaan perubahan email")
  
  const duplicate = await prisma.user.findUnique({where: {email: newEmail}})
  if (duplicate) throw new AppError(409, "Email sudah digunakan akun lain")

  const [updated] = await prisma.$transaction([
    prisma.user.update({
      where: {id: record.userId},
      data: {email: newEmail, pendingEmail: null, isVerified: true},
      select: PROFILE_SAFE_SELECT
    }),
    prisma.verificationToken.update({where: {id: record.id}, data: {usedAt: new Date()}})
  ])
  return updated
}
