"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import type {UseFormRegisterReturn} from "react-hook-form"

interface PasswordFieldProps {
    label: string
    registration: UseFormRegisterReturn
    error?: string
    forgotHref?: string
    accent?: "teal" | "coral"
}

function FieldHeader ({label, forgotHref}: {label: string; forgotHref?: string}) {
    return (
        <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700">{label}</label>
            {forgotHref && (
                <Link href={forgotHref} className="text-xs font-medium text-brand-teal hover:underline">
                    Lupa Kata Sandi?
                </Link>
            )}
        </div>
    )
}

export function PasswordField({label, registration, error, forgotHref, accent = "teal"} : PasswordFieldProps) {
    const [show, setShow] = useState(false)
    const ringClass = accent === "coral" ? "focus:border-brand-coral" : "focus:border-brand-teal"
    return (
        <div>
            <FieldHeader label={label} forgotHref={forgotHref} />
            <div className="relative">
                <input type={show ? "text" : "password"} placeholder="••••••••" {...registration} className={`w-full rounded-lg border border-slate-300 px-3.5 py-2.5 pr-10 text-sm outline-none ${ringClass}`} />
                <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-2.5 text-slate-500">
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
            </div>
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    )
}