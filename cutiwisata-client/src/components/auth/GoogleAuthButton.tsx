"use client";

import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { googleLoginApi } from "@/services/auth.service";
import { getErrorMessage } from "@/lib/axios";
import type { UserRole } from "@/types/auth";

interface GoogleAuthButtonProps {
  role: UserRole;
  onSuccessRedirect: (targetPath: string) => void;
  onError: (message: string) => void;
}

async function processGoogleToken(res: CredentialResponse, role: UserRole, onSuccessRedirect: (path: string) => void, onError: (msg: string) => void) {
  if (!res.credential) return onError("Gagal mendapatkan tiket dari Google");
  try {
    const result = await googleLoginApi(res.credential, role);
    if (result.needsTenantProfile) return onSuccessRedirect("/verify-email?mode=google-tenant");
    onSuccessRedirect(role === "TENANT" ? "/dashboard" : "/");
  } catch (err) {
    onError(getErrorMessage(err));
  }
}

export function GoogleAuthButton({ role, onSuccessRedirect, onError }: GoogleAuthButtonProps) {
  return (
    <div className="flex w-full justify-center overflow-hidden rounded-lg">
      <GoogleLogin onSuccess={(res) => processGoogleToken(res, role, onSuccessRedirect, onError)} onError={() => onError("Login Google dibatalkan atau gagal")} text="continue_with" shape="rectangular" size="large" width="380" />
    </div>
  );
}
