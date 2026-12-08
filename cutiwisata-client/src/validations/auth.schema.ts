import { z } from "zod";

export const passwordRule = z.string().min(8, "Kata sandi minimal 8 karakter").regex(/[A-Z]/, "Wajib mengandung huruf besar").regex(/[a-z]/, "Wajib mengandung huruf kecil").regex(/[0-9]/, "Wajib mengandung angka");

export const emailOnlySchema = z.object({
  email: z.string().trim().toLowerCase().email("Format email tidak valid"),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Format email tidak valid"),
  password: z.string().min(1, "Kata sandi wajib diisi"),
});

export const verifyUserSchema = z
  .object({
    name: z.string().trim().min(2, "Nama lengkap minimal 2 karakter"),
    password: passwordRule,
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Konfirmasi kata sandi tidak cocok",
    path: ["confirmPassword"],
  });

export const tenantProfileFields = {
  businessName: z.string().trim().min(2, "Nama bisnis wajib diisi"),
  phone: z
    .string()
    .trim()
    .min(8, "Nomor HP tidak valid")
    .regex(/^[0-9]+$/, "Hanya boleh berisi angka"),
  address: z.string().trim().min(5, "Alamat bisnis wajib diisi minimal 5 karakter"),
  bankName: z.string().trim().min(2, "Nama bank wajib diisi"),
  bankAccountNumber: z
    .string()
    .trim()
    .min(5, "Nomor rekening tidak valid")
    .regex(/^[0-9]+$/, "Hanya boleh berisi angka"),
  bankAccountHolder: z.string().trim().min(2, "Nama pemilik rekening wajib diisi"),
};

export const verifyTenantSchema = z
.object({
    ...tenantProfileFields,
    password: passwordRule,
    confirmPassword: z.string()
})
.refine((d) => d.password === d.confirmPassword, {
    message: "Konfirmasi kata sandi tidak cocok",
    path: ["confirmPasssword"]
})

export const completeTenantSchema = z.object(tenantProfileFields)

export const resetPasswordSchema = z
.object({
    password: passwordRule,
    confirmPassword: z.string()
})
.refine((d) => d.password === d.confirmPassword, {
    message: "Konfirmasi kata sandi tidak cocok",
    path: ["confirmPassword"]
})

export type emailOnlyForm = z.infer<typeof emailOnlySchema>
export type LoginForm = z.infer<typeof loginSchema>
export type VerifyUserForm = z.infer<typeof verifyUserSchema>
export type VerifyTenantForm = z.infer<typeof verifyTenantSchema>
export type CompleteTenantForm = z.infer<typeof completeTenantSchema>
export type ResetPasswordForm = z.infer<typeof resetPasswordSchema>