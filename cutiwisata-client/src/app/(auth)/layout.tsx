import type { ReactNode } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { USER_MESH_STYLE } from "@/components/auth/authMeshStyles";

export default function AuthRootLayout({ children }: { children: ReactNode }) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "google-client-id-belum-diisi";
  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div style={USER_MESH_STYLE} className="min-h-screen w-full">
        {children}
      </div>
    </GoogleOAuthProvider>
  );
}
