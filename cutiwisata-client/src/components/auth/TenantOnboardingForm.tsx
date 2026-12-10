"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm, type FieldErrors, type UseFormRegister } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { completeTenantSchema, verifyTenantSchema, type CompleteTenantForm, type VerifyTenantForm } from "@/validations/auth.schema";
import { completeTenantProfileApi, verifyTenantApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";
import { TENANT_MESH_STYLE } from "./authMeshStyles";
import { PasswordField } from "./PasswordField";
import { PasswordCheckList } from "./PasswordCheckList";
import { error } from "console";

const BANK_OPTIONS = ["BCA", "Mandiri", "BNI", "BRI", "CIMB Niaga", "BSI"];

function TenantBrandColumn() {
  return (
    <div className="hidden flex-col items-center justify-between py-6 lg:flex">
      <div />
      <div className="flex flex-col items-center">
        <Image src="/mascot-tenant.png" alt="Maskot Tenant Cutiwisata" width={320} height={320} className="mb-4 h-64 w-64 object-contain drop-shadow-md xl:h-72 xl:w-72"/>
        <div className="flex items-center gap-4">
          <Image src="/favicon-teal 2.png" alt="Logo CutiWisata" width={84} height={84} />
          <span className="text-5xl font-extrabold tracking-tight">
            <span className="text-brand-teal">Cuti</span>
            <span className="text-brand-coral">Wisata</span>
          </span>
        </div>
        <p className="mt-5 text-lg italic text-slate-700">Jadilah Tenant dan nikmati semua keuntungannya</p>
      </div>
      <p className="max-w-sm text-xs leading-relaxed text-slate-600">Dengan membuat akun Mitra Tenant, Anda setuju menjaga keamanan kredensial akses properti Anda.</p>
    </div>
  );
}

function OrangeInput({ label, placeholder, reg, error }: { label: string; placeholder: string; reg: ReturnType<UseFormRegister<CompleteTenantForm>>; error?: string }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-bold text-slate-800">{label}</label>
      <input type="text" placeholder={placeholder} {...reg} className="w-full rounded-lg border border-orange-400 px-3.5 py-2 text-sm outline-none focus: border-brand-coral focus:ring-1 focus:ring-brand-coral" />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function BusinessFields({ register, errors }: { register: UseFormRegister<CompleteTenantForm>; errors: FieldErrors<CompleteTenantForm> }) {
  return (
    <div className="space-y-3.5">
      <OrangeInput label="Nama Bisnis*" placeholder="Cangu Coastal Living" reg={register("businessName")} error={errors.businessName?.message} />
      <OrangeInput label="Nomor HP*" placeholder="081234567890" reg={register("phone")} error={errors.phone?.message} />
      <OrangeInput label="Alamat Bisnis*" placeholder="Jl.Pantai Patu Bolong No.45, Bali" reg={register("address")} error={errors.address?.message} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-800">Nama Bank*</label>
          <select {...register("bankName")} className="w-full rounded-lg border border-orange-400 bg-white px-3 py-2 text-sm outline-none focus: border-brand-coral">
            {BANK_OPTIONS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <OrangeInput label="Nomor Rekening*" placeholder="Nomor Rekening" reg={register("bankAccountNumber")} error={errors.bankAccountNumber?.message} />
      </div>
      <OrangeInput label="Nama Akun Bank" placeholder="Nama Akun Bank" reg={register("bankAccountHolder")} error={errors.bankAccountHolder?.message} />
    </div>
  );
}

function GoogleTenantInner() {
  const router = useRouter();
  const [errMsg, setErrMsg] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CompleteTenantForm>({ resolver: zodResolver(completeTenantSchema), defaultValues: { bankName: "BCA" } });
  const onSubmit = async (v: CompleteTenantForm) => {
    try {
      await completeTenantProfileApi(v);
      router.push("/dashboard");
    } catch (e) {
      setErrMsg(getErrorMessage(e));
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {errMsg && <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{errMsg}</div>}
      <BusinessFields register={register} errors={errors} />
      <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-brand-coral py-2.5 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-50">
        {isSubmitting ? "Meyimpan ..." : "Simpan & Masuk"}
      </button>
    </form>
  );
}

function EmailTenantInner({ token }: { token: string }) {
  const router = useRouter();
  const [errMsg, setErrMsg] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<VerifyTenantForm>({ resolver: zodResolver(verifyTenantSchema), defaultValues: { bankName: "BCA" } });
  const onSubmit = async (v: VerifyTenantForm) => {
    try {
      await verifyTenantApi(token, v);
      router.push("/tenant/login?step=form");
    } catch (e) {
      setErrMsg(getErrorMessage(e));
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {errMsg && <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{errMsg}</div>}
      <BusinessFields register={register as unknown as UseFormRegister<CompleteTenantForm>} errors={errors} />
      <div>
        <PasswordField label="Buat Kata Sandi*" registration={register("password")} error={errors.password?.message} accent="coral" />
        <PasswordCheckList value={watch("password")} />
      </div>
      <PasswordField label="Konfirmasi Kata Sandi*" registration={register("confirmPassword")} error={errors.confirmPassword?.message} accent="coral" />
      <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-brand-coral py-2.5 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-50">
        {isSubmitting ? "Menyimpan ..." : "Daftar & Masuk Ulang"}
      </button>
    </form>
  );
}

export function TenantOnboardingForm({ mode, token = "" }: { mode: "google" | "email"; token?: string }) {
  return (
    <div style={TENANT_MESH_STYLE} className="flex min-h-screen w-full items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl grid-cols-1 gap-10 lg:grid-cols-2">
        <TenantBrandColumn />
        <div className="w-full rounded-2xl bg-white p-6 text-slate-800 shadow-xl sm:p-8">
          <h1 className="text-center text-lg font-bold text-slate-800">Lengkapi Data Diri Tenant</h1>
          <p className="mt-2 mb-5 text-xs leading-relaxed text-slate-600">Akun khusus pengelola properti dengan isolasi hak akses penuh (RBAC). Lengkapi data dirimu sebagai Tenant dan mulai sewakan properti Anda.</p>
          {mode === "google" ? <GoogleTenantInner /> : <EmailTenantInner token={token} />}
        </div>
      </div>
    </div>
  );
}
