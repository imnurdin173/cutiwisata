"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/types/dashboard";

interface SidebarItemProps {
  item: NavItem;
}

export default function SidebarItem({ item }: SidebarItemProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(
    item.children?.some((c) => c.href === pathname) ?? false,
  );

  const Icon = item.icon;
  const hasChildren = item.children !== undefined;
  const isActive = !hasChildren && pathname === item.href;

  const baseClass =
    "flex w-full items-center gap-2 px-3 py-2 text-sm md:text-md lg:text-lg text-white transition-colors";
  const activeClass = isActive
    ? "bg-linear-to-r from-white/50 to-teal-950 font-semibold lg:rounded-l-3xl"
    : "hover:bg-white/10 lg:rounded-l-3xl";

  const content = (
    <>
      <Icon size={20} aria-hidden />
      <span className="flex-1 text-left">{item.label}</span>
      {hasChildren && (
        <ChevronDown
          size={14}
          aria-hidden
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      )}
    </>
  );

  if (!hasChildren) {
    return (
      <Link href={item.href} className={`${baseClass} ${activeClass}`}>
        {content}
      </Link>
    );
  }

  return (
    <div>

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`${baseClass} ${activeClass}`}
      >
        {content}
      </button>
      {open && item.children!.length > 0 && (
        <ul className="py-1">
            {item.children!.map((child) => (
                <li key={child.label}>
                    <Link href={child.href}
                    className="block py-1.5 pl-9 text-xs lg:text-lg text-white/90 hover:text-white">
                        {child.label}
                    </Link>
                </li>
            ))}
        </ul>
      )}
    </div>
  );
}
