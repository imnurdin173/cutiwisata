"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { verifyUserSchema, type VerifyUserForm as VerifyUserValues } from "@/validations/auth.schema";
import { verifyUserApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";
import { AuthCard } from "./AuthCard";
import { PasswordField } from "./PasswordField";
import { PasswordCheckList } from "./PasswordCheckList";

function VerifyUserHeader({ email }: { email: string }) {
  return (
    <div className="mb-5">
      <h1 className="text-xl font-bold text-slate-800">Lengkapi data dirimu</h1>
      <p className="mt-1 text-xs text-slate-600 sm:text-sm">
        Masukkan identitas dirimu dan kata sandi yang aman untuk akun <strong className="text-slate-800">{email}</strong>
      </p>
    </div>
  );
}

function FullNameField({ registration, error }: { registration: UseFormRegisterReturn; error?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-700">Nama Lengkap*</label>
      <input type="text" placeholder="John Doe" {...registration} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-teal" />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

async function submitUserVerify(token: string, values: VerifyUserValues, onDone: () => void, onError: (m: string) => void) {
  try {
    onError("");
    await verifyUserApi(token, values);
    onDone();
  } catch (err) {
    onError(getErrorMessage(err));
  }
}

export function VerifyUserForm({ token, email }: { token: string; email: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<VerifyUserValues>({ resolver: zodResolver(verifyUserSchema) });

  return (
    <AuthCard showMascot>
      <VerifyUserHeader email={email} />
      {serverError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{serverError}</div>}
      <form onSubmit={handleSubmit((v) => submitUserVerify(token, v, () => router.push("/user/login?step=form"), setServerError))} className="space-y-4">
        <FullNameField registration={register("name")} error={errors.name?.message} />
        <div>
          <PasswordField label="Kata Sandi*" registration={register("password")} error={errors.password?.message} />
          <PasswordCheckList value={watch("password")} />
        </div>
        <PasswordField label="Konfirmasi Kata Sandi*" registration={register("confirmPassword")} error={errors.confirmPassword?.message} />
        <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50">
          {isSubmitting ? "Menyimpan..." : "Daftar & Masuk ulang"}
        </button>
      </form>
    </AuthCard>
  );
}
