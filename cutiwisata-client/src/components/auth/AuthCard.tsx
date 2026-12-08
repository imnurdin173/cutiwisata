import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

interface AuthCardProps {
  children: ReactNode;
  showMascot?: boolean;
}

function BrandLogo() {
  return (
    <Link href="/" className="relative z-10 inline-flex items-center gap-2">
      <Image src="/favicon-teal 2.png" alt="Logo CutiWisata" width={34} height={34} />
      <span className="text-lg font-bold tracking-tight">
        <span className="text-brand-teal">Cuti</span>
        <span className="text-brand-coral">Wisata</span>
      </span>
    </Link>
  );
}

function WaveHeader({ showMascot }: { showMascot: boolean }) {
  return (
    <div className="relative h-28 w-full bg-gradient-to-r from-teal-600/20 via-teal-100/40 to-orange-300/30 px-6 pt-5">
      <BrandLogo />
      {showMascot && <Image src="/mascot-2.png" alt="Maskot" width={76} height={76} className="absolute right-6 bottom-1 z-10"/>}
      <div className="absolute inset-x-0 -bottom-5 h-10 rounded-t-[100%] bg-white" />
    </div>
  );
}

export function AuthCard({ children, showMascot = false }: AuthCardProps) {
  return (
    <section className="w-full max-w-[540px] overflow-hidden rounded-2xl bg-white text-slate-800 shadow-xl">
      <WaveHeader showMascot={showMascot} />
      <div className="relative px-6 pt-3 pb-8 sm:px-12 sm:pb-10">{children}</div>
    </section>
  );
}
