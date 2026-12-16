"use client";

import { useState } from "react";
import { useForm, type FieldErrors, type UseFormRegister } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getErrorMessage } from "@/lib/axios";
import { updateProfileApi } from "@/services/profile.service";
import type { AuthUser } from "@/types/auth";
import { updateProfileSchema, type UpdateProfileForm } from "@/validations/profile.schema";

interface Props {
  user: AuthUser;
  onUpdated: (user: AuthUser) => void;
}

const inputCls = "w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600";

function TenantFields({ register, errors }: { register: UseFormRegister<UpdateProfileForm>; errors: FieldErrors<UpdateProfileForm> }) {
  return (
    <div className="space-y-4 border-t border-slate-200 pt-4">
      <h3 className="text-sm font-bold text-slate-800">Informasi Bisnis & Rekening Tenant</h3>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Bisnis</label>
        <input {...register("businessName")} className={inputCls} />
        {errors.businessName && <p className="mt-1 text-xs text-red-600">{errors.businessName.message}</p>}
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">Alamat Bisnis</label>
        <input {...register("address")} className={inputCls} />
        {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address.message}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Bank</label>
          <input {...register("bankName")} className={inputCls} />
          {errors.bankName && <p className="mt-1 text-xs text-red-600">{errors.bankName.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Nomor Rekening</label>
          <input {...register("bankAccountNumber")} className={inputCls} />
          {errors.bankAccountNumber && <p className="mt-1 text-xs text-red-600">{errors.bankAccountNumber.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Pemilik Bank</label>
          <input {...register("bankAccountHolder")} className={inputCls} />
          {errors.bankAccountHolder && <p className="mt-1 text-xs text-red-600">{errors.bankAccountHolder.message}</p>}
        </div>
      </div>
    </div>
  );
}

export function EditProfileForm({ user, onUpdated }: Props) {
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdateProfileForm>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: user.name ?? "",
      phone: user.phone ?? "",
      businessName: user.tenantProfile?.businessName ?? undefined,
      address: user.tenantProfile?.address ?? undefined,
      bankName: user.tenantProfile?.bankName ?? undefined,
      bankAccountNumber: user.tenantProfile?.bankAccountNumber ?? undefined,
      bankAccountHolder: user.tenantProfile?.bankAccountHolder ?? undefined,
    },
  });

  const onSubmit = async (values: UpdateProfileForm) => {
    setStatus(null);
    try {
      const payload = { ...values, phone: values.phone || undefined };
      const updated = await updateProfileApi(payload);
      onUpdated(updated);
      setStatus({ type: "ok", text: "Perubahan profil berhasil disimpan" });
    } catch (err) {
      setStatus({ type: "err", text: getErrorMessage(err) });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">Email Terdaftar</label>
        <input value={user.email} disabled className={`${inputCls} bg-slate-100 text-slate-500`} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap</label>
          <input {...register("name")} className={inputCls} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">Nomor HP</label>
          <input {...register("phone")} placeholder="081234567890" className={inputCls} />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>
      </div>

      {user.role === "TENANT" && <TenantFields register={register} errors={errors} />}

      {status && <div className={`rounded-lg border px-4 py-2.5 text-sm ${status.type === "ok" ? "border-teal-200 bg-teal-50 text-teal-800" : "border-red-200 bg-red-50 text-red-800"}`}>{status.text}</div>}
      <button type="submit" disabled={isSubmitting} className="rounded-lg bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50">
        {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
      </button>
    </form>
  );
}
