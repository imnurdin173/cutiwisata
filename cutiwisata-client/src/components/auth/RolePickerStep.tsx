import Image from "next/image";
import Link from "next/link";
import type { UserRole } from "@/types/auth";

interface RoleCardItemProps {
  href: string;
  label: string;
  imageSrc: string;
  active: boolean;
}

function RoleCardItem({ href, label, imageSrc, active }: RoleCardItemProps) {
  const boxClass = active ? "bg-brand-teal/85 text-white shadow-md ring-2 ring-brand-teal" : "bg-slate-100 text-slate-800 hover:bg-slate-200/80";
  return (
    <Link href={href} className={`flex w-36 flex-col items-center rounded-xl p-4 transition ${boxClass}`}>
      <Image src={imageSrc} alt={label} width={96} height={96} className="h-24 w-24 object-contain" />
      <span className="mt-2 text-center text-sm font-bold leading-tight">{label}</span>
    </Link>
  );
}

export function RolePickerStep({ activeRole }: { activeRole: UserRole }) {
  const nextHref = activeRole === "TENANT" ? "/tenant/login?step=form" : "/user/login?step=form";
  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="text-xl font-bold text-slate-800">Pilih Peranmu</h1>
      <p className="mt-2 max-w-md text-xs text-slate-600 sm:text-sm">Silakan pilih peranmu yang sesuai untuk masuk CutiWisata. Pastikan peran yang kamu pilih sudah sesuai dengan email yang terdaftar.</p>
      <div className="my-6 flex items-center justify-center gap-4">
        <RoleCardItem href="/user/login" label="Wisatawan" imageSrc="/mascot-1.png" active={activeRole === "USER"} />
        <RoleCardItem href="/tenant/login" label="Tenant / Penyedia" imageSrc="/mascot-tenant.png" active={activeRole === "TENANT"} />
      </div>
      <Link href={nextHref} className="w-full rounded-lg bg-brand-teal py-3 text-sm font-semibold text-white transition hover:bg-teal-700">
        Lanjutkan
      </Link>
    </div>
  );
}
