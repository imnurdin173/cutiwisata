"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Camera } from "lucide-react";
import { getErrorMessage } from "@/lib/axios";
import { uploadAvatarApi } from "@/services/profile.service";
import type { AuthUser } from "@/types/auth";
import { validateAvatarFile } from "@/validations/profile.schema";

interface Props {
  user: AuthUser;
  onUpdated: (user: AuthUser) => void;
}

const getInitials = (user: AuthUser) => (user.name ?? user.email).slice(0, 2).toUpperCase();

export function AvatarUploader({ user, onUpdated }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const validationError = validateAvatarFile(file);
    if (validationError) return setStatus({ type: "err", text: validationError });

    setUploading(true);
    setStatus(null);

    try {
      const updated = await uploadAvatarApi(file);
      onUpdated(updated);
      setStatus({ type: "ok", text: "Foto profil berhasil diperbarui" });
    } catch (err) {
      setStatus({ type: "err", text: getErrorMessage(err) });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
      {user.avatar ? (
        <img src={user.avatar} alt="Avatar" className="h-20 w-20 rounded-full object-cover border border-slate-200" />
      ) : (
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-600 text-xl font-bold text-white">{getInitials(user)}</div>
      )}
      <div>
        <input ref={inputRef} type="file" accept=".jpg, .jpeg, .png, .gif" onChange={handleFileChange} className="hidden" />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <Camera className="h-4 w-4" />
          {uploading ? "Mengunggah..." : "Ubah foto profil"}
        </button>
        <p className="mt-1.5 text-xs text-slate-500">Format .jpg, .jpeg, .png, atau .gif. Maksimal 1 MB</p>
        {status && <p className={`mt-1.5 text-xs font-medium ${status.type === "ok" ? "text-teal-700" : "text-red-600"}`}>{status.text}</p>}
      </div>
    </div>
  );
}
