import type { LucideIcon } from "lucide-react";
export type statTone = "teal" | "orange";

export interface StatItem {
    label: string;
    value: number;
    tone: statTone;
}

export interface NavItem { 
    label: string;
    href: string;
    icon: LucideIcon;
    children?: NavChild[];
}

export interface NavChild {
    label:string;
    href: string;
} 