import type { ReactNode } from "react";
import { USER_MESH_STYLE } from "@/components/auth/authMeshStyles";

export default function UserAuthLayout({ children }: { children: ReactNode }) {
  return (
    <main style={USER_MESH_STYLE} className="flex min-h-screen w-full items-center justify-center px-4 py-10">
      {children}
    </main>
  );
}