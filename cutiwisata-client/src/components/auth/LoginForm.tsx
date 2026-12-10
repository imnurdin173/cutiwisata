"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {useForm, type UseFormRegisterReturn} from "react-hook-form"
import {zodResolver}  from "@hookform/resolvers/zod"
import { ChevronLeft } from "lucide-react"
import { loginSchema, type LoginForm as LoginFormValues } from "@/validations/auth.schema"
import { loginByRoleApi } from "@/services/auth.service"
import { getErrorMessage } from "@/lib/axios"
import type { UserRole } from "@/types/auth"
import { PasswordField } from "./PasswordField"
import { GoogleAuthButton } from "./GoogleAuthButton"

function LoginHeader({role}: {role: UserRole}) {
    const backHref = role === "TENANT" ? "/tenant/login" : "/user/login"
    const title = role === "TENANT" ? "Halo Tenant!" : "Halo Wisatawan"
    return (
        <div className="mb-5">
            <div className="flex items-center gap-2">
                <Link href={backHref} className="rounded-md p-1 text-slate-600 hover:bg-slate-100">
                <ChevronLeft className="h-5 w-5" />
                </Link>
                <h1 className="text-xl font-bold text-slate-800">{title}</h1>
            </div>
            <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
                Silakan masuk kembali melalui email yang sudah kamu daftarkan atau masuk melalui Google
            </p>
        </div>
    )
}

function EmailField({registration, error, role}: {registration: UseFormRegisterReturn; error?: string; role: UserRole}) {
    const placeholder = role === "TENANT" ? "tenant@gmail.com" : "user@gmail.com"
    return (
        <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Alamat Email
            </label>
            <input type="email" placeholder={placeholder} {...registration} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-teal" />
            {error && <p className="mt-1 text-xs text-red-600"> {error}</p>}
        </div>
    )
}

function LoginFooter({role, onRedirect, onError}: {role: UserRole; onRedirect: (p: string) => void; onError: (m: string) => void}) {
    const registerHref = role === "TENANT" ? "/tenant/register" : "/user/register"
    return (
        <div className="mt-5">
            <div className="my-4 flex items-center gap-3 text-xs text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                <span>atau lanjutkan dengan</span>
                <span className="h-px flex-1 bg-slate-200"/>
            </div>
            <GoogleAuthButton role={role} onSuccessRedirect={onRedirect} onError={onError} />
            <p className="mt-5 text-center text-xs text-slate-600">
                Belum punya akun? <Link href={registerHref} className="font-semibold text-brand-coral hover:underline">Daftar sekarang</Link>
            </p>
        </div>
    )
}

async function submitLogin (role: UserRole, values: LoginFormValues, onSuccess: (p: string) => void, onError: (m:string) => void) {
    try {
        onError("")
        await loginByRoleApi(role, values)
        onSuccess(role === "TENANT" ? "/dashboard" : "/")
    } catch (err) {
        onError(getErrorMessage(err))
    }
}

export function LoginForm({role}: {role: UserRole}) {
    const router = useRouter()
    const [serverError, setServerError] = useState("")
    const {register, handleSubmit, formState: {errors, isSubmitting}} = useForm<LoginFormValues>({resolver: zodResolver(loginSchema)})
    const btnClass = role === "TENANT" ? "bg-brand-coral hover:bg-orange-600" : "bg-brand-teal hover:bg-teal-700"

   return (
    <div>
      <LoginHeader role={role} />
      {serverError && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{serverError}</div>}
      <form onSubmit={handleSubmit((v) => submitLogin(role, v, (p) => router.push(p), setServerError))} className="space-y-4">
        <EmailField registration={register("email")} error={errors.email?.message} role={role} />
        <PasswordField label="Kata Sandi" registration={register("password")} error={errors.password?.message} forgotHref={`/forgot-password?role=${role.toLowerCase()}`} accent={role === "TENANT" ? "coral" : "teal"} />
        <button type="submit" disabled={isSubmitting} className={`w-full rounded-lg py-2.5 text-sm font-semibold text-white transition disabled:opacity-50 ${btnClass}`}>
          {isSubmitting ? "Memproses..." : "Masuk"}
        </button>
      </form>
      <LoginFooter role={role} onRedirect={(p) => router.push(p)} onError={setServerError} />
    </div>
  );
}
