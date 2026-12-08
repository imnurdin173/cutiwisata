import type { ReactNode } from "react";
import { TENANT_MESH_STYLE } from "@/components/auth/authMeshStyles";

export default function TenantAuthLayout({ children }: { children: ReactNode }) {
  return (
    <main style={TENANT_MESH_STYLE} className="flex min-h-screen w-full items-center justify-center px-4 py-10">
      {children}
    </main>
  );
}