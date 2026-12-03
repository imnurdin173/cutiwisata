import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color:"#0D9488" },
    {media: "(prefers-color-scheme: dark)", color: "#0B1120"},
  ],
};

export const metadata: Metadata = {
  title: {
    default: "CutiWisata — Platform Reservasi Penginapan & Layanan Wisata",
    template: "%s | CutiWisata",
  },
  description:
    "Temukan dan pesan vila, penginapan, serta layanan wisata terbaik dengan mudah di CutiWisata",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning className={cn("font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
