import Link from "next/link";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { ConfirmDialog } from "../ui/ConfirmDialog";

export default function PaymentNavbar() {
  return (
    <header className="sticky  w-full top-0 z-50 border-b bg-white border-slate-300 shadow-sm">
      <nav className="flex mx-auto h-16 w-full max-w-6xl justify-between px-4 py-4">
          <Link href="/" aria-label="Kembali ke Beranda Cutiwisata">
            <Image
              src="/logo-wordmark-2.png"
              alt=""
              width={944}
              height={184}
              className="h-auto w-full max-w-35 object-contain"
            />
          </Link>
        <div className="flex">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 rounded-xs text-sm lg:text-md font-semibold outline-none focus:visible:ring-2 focus-visible:ring-ring">
              <span className="max-w-40 truncate">Serana Nurmala</span>
              <ChevronDown
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Link href="/">Kembali</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </header>
  );
}
