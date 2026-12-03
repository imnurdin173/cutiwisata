import {z} from "zod";

export const passwordRule = z
.string()
.min(8, "Kata sandi minimal 8 karakter")
.regex(/[A-Z]/, "Wajib mengandung huruf besar")
.regex(/[a-z]/, "Wajib mengandung huruf kecil")
.regex(/[0-9]/, "Wajib mengandung angka")

export const emailOnlySchema = z.object({
    email: z.string().trim().toLowerCase().email("Format email tidak valid")
})

export const verifyUserSchema = z 
.object({
    token: z.string().min(1, "Token wajib diisi"),
    name: z.string().trim().min(2, "Nama lengkap minimal 2 karakter"),
    password: passwordRule,
    confirmPassword: z.string(),
})
.refine((d) => d.password === d.confirmPassword, {
    message: "Konfirmasi kata sandi tidak cocok",
    path: ["confirmPassword"],
})

export const verifyTenantSchema = z
.object({
    token: z.string().min(1, "Token wajib diisi"),
    businessName: z.string().trim().min(2, "Nama bisnis wajib diisi"),
    phone: z.string().trim().min(8, "Nomor HP tidak valid").regex(/^[0-9]+$/, "Hanya boleh berisi angka"),
    address: z.string().trim().min(5, "Alamat bisnis wajib diisi"),
    bankName: z.string().trim().min(2, "Nama bank wajib diisi"),
    bankAccountNumber: z.string().trim().min(5, "Nomor rekening tidak valid").regex(/^[0-9]+$/, "Hanya boleh berisi angka"),
    bankAccountHolder: z.string().trim().min(2, "Nama pemilik rekening wajib diisi"),
    password: passwordRule,
    confirmPassword: z.string(),
})
.refine((d) => d.password === d.confirmPassword, {
    message: "Konfirmasi kata sandi tidak cocok",
    path: ["confirmPassword"]
})

export type VerifyUserInput = z.infer<typeof verifyUserSchema>
export type verifyTenantInput = z.infer<typeof verifyTenantSchema>

export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().email("Format email tidak valid"),
    password: z.string().min(1, "Kata sandi wajib diisi")
})

export const resetPasswordSchema = z.object({
    token: z.string().min(1, "Token wajib diisi"),
    password: passwordRule,
    confirmPassword: z.string(),
})
.refine((d) => d.password === d.confirmPassword, {
    message: "Konfirmasi kata sandi tidak cocok",
    path: ["confirmPassword"]
})

export type LoginInput = z.infer<typeof loginSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>

export const googleAuthSchema = z.object({
    idToken: z.string().min(1, "Google token wajib diisi"),
    role: z.enum(["USER", "TENANT"])
})

export const completeTenantProfileSchema = z.object({
    businessName: z.string().trim().min(2, "Nama bisnis wajib diisi"),
    phone: z.string().trim().min(8, "Nomor HP tidak valid").regex(/^[0-9]+$/, "Hanya boleh berisi angka"),
    address: z.string().trim().min(5, "Alamat bisnis wajib diisi"),
    bankName: z.string().trim().min(2, "Nama bank wajib diisi"),
    bankAccountNumber: z.string().trim().min(5, "Nomor rekening tidak valid").regex(/^[0-9]+$/, "Hanya boleh berisi angka"),
    bankAccountHolder: z.string().trim().min(2, "Nama pemilik rekening wajib diisi")
})

export type GoogleAuthInput = z.infer<typeof googleAuthSchema>
export type CompleteTenantProfileInput = z.infer<typeof completeTenantProfileSchema>
