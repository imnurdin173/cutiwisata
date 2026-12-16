"use client"

import { useEffect, useState } from "react"
import { getErrorMessage } from "@/lib/axios"
import { getMeApi } from "@/services/auth.service"
import type { AuthUser } from "@/types/auth"
import { AvatarUploader } from "./AvatarUploader"
import { EditProfileForm } from "./EditProfileForm"

export function ProfileEditor() {
    const [user, setUser] = useState<AuthUser | null>(null)
    const [error, setError] = useState("")

    useEffect(() => {
        getMeApi().then(setUser).catch((err) => setError(getErrorMessage(err)))
    }, [])

    if (error) return <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
    </div>
    if (!user) return <div className="rounded-lg bg-white p-6 text-sm text-slate-500 shadow-sm">
        Memuat data profil...
    </div>

    return (
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <h1 className="mb-6 text-xl font-bold text-slate-800">Ubah Profil</h1>
            <AvatarUploader user={user} onUpdated={setUser} />
            <EditProfileForm user={user} onUpdated={setUser} />
        </div>
    )
}
