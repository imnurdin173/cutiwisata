import { prisma } from "../config/prisma";
import bcrypt from "bcryptjs";
import type { Role } from "../generated/prisma/enums";
import { AppError } from "../utils/appError";
import { uploadBufferToCloudinary } from "../utils/cloudinary.util";
import type { ChangePasswordInput, UpdateProfileInput } from "../validations/profile.validation";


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
  const user = await prisma.user.findUnique({where: {id: userId}})
  if (!user || user.deletedAt) throw new AppError(404, "Pengguna tidak ditemukkan")
  if (user.authProvider !== "EMAIL" || !user.passwordHash){
    throw new AppError(404, "Ganti kata sandi hanya berlaku untuk akun email")
  }
  const isMatch = await bcrypt.compare(input.currentPassword, user.passwordHash)
  if (!isMatch) throw new AppError(400, "Kata sandi saat ini salah")

  const passwordHash = await bcrypt.hash(input.newPassword, 10)
  await prisma.user.update({where: {id: userId}, data: {passwordHash}})
}