import {z} from "zod"
import { passwordRule } from "./auth.validation"

export const updateProfileSchema = z.object({
    name: z.string().trim().min(2, "Nama minimal 2 karakter"),
    phone: z.string().trim().min(8, "Nomor HP minimal 8 digit").regex(/^[0-9]+$/, "Nomor HP hanya boleh berisi angka").optional(),
    businessName: z.string().trim().min(2, "Nama bisnis minimal 2 karakter").optional(),
    address: z.string().trim().min(5, "Alamat bisnis minimal 5 karakter").optional(),
    bankName: z.string().trim().min(2, "Nama Bank wajib diisi").optional(),
    bankAccountNumber: z.string().trim().min(5, "Nomor rekening minimal 5 digit").regex(/^[0-9]+$/, "Nomor rekening hanya boleh berisi angka").optional(),
    bankAccountHolder: z.string().trim().min(2, "Nama pemilik rekening wajib diisi").optional()
})

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, "Kata sandi saat ini wajib diisi"),
    newPassword: passwordRule,
    confirmPassword: z.string()
})
.refine((d) => d.newPassword === d.confirmPassword, {
    message: "Konfirmasi kata sandi tidak cocok",
    path: ["confirmPassword"]
})

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>

export const changeEmailSchema = z.object({
    newEmail: z.string().trim().toLowerCase().email("Format email baru tidak valid")
})

export const verifyChangeEmailSchema = z.object({
    token: z.string().min(1, "Token verifikasi wajib diisi")
})