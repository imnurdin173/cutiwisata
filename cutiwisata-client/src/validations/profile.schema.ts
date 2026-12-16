import { z } from "zod";
import { passwordRule } from "./auth.schema";

const MAX_AVATAR_BYTES = 1 * 1024 * 1024;
const ALLOWED_AVATAR_MIMES = ["image/jpeg", "image/png", "image/gif"];

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter"),
  phone: z
    .string()
    .trim()
    .refine((val) => val === "" || /^[0-9]{8,}$/.test(val), {
      message: "Nomor HP minimal 8 digit angka",
    })
    .optional(),
  businessName: z.string().trim().min(2, "Nama bisnis minimal 2 karakter").optional(),
  address: z.string().trim().min(5, "Alamat bisnis minimal 5 karakter").optional(),
  bankName: z.string().trim().min(2, "Nama bank wajib diisi").optional(),
  bankAccountNumber: z
    .string()
    .trim()
    .refine((val) => val === "" || /^[0-9]{5,}$/.test(val), {
      message: "Nomor rekening minimal 5 digit angka",
    })
    .optional(),
  bankAccountHolder: z.string().trim().min(2, "Nama pemilik rekening wajib diisi").optional(),
});

export type UpdateProfileForm = z.infer<typeof updateProfileSchema>;

export function validateAvatarFile(file: File): string | null {
    if (!ALLOWED_AVATAR_MIMES.includes(file.type)) {
        return "Format foto wajib .jpg, .jpeg, .png, atau .gif"
    }
    if (file.size > MAX_AVATAR_BYTES) {
        return "ukuran foto maksimal 1MB"
    }
    return null
}

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Kata sandi saat ini wajib diisi"),
  newPassword: passwordRule,
  confirmPassword: z.string()
})
.refine((d) => d.newPassword === d.confirmPassword, {
  message: "Konfirmasi kata sandi tidak cocok",
  path: ["confirmPassword"]
})

export type ChangePasswordForm = z.infer<typeof changePasswordSchema>

export const changeEmailSchema = z.object({
  newEmail: z.string().trim().toLowerCase().email("Format email baru tidak valid")
})

export type ChangeEmailForm = z.infer<typeof changeEmailSchema>