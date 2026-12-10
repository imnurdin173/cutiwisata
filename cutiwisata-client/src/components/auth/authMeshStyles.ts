import type { CSSProperties } from "react";

export const USER_MESH_STYLE: CSSProperties = {
  backgroundColor: "#0d9488",
  backgroundImage: [
    "radial-gradient(ellipse 65% 55% at 72% 0%, #ff5e00 0%, transparent 70%)",
    "radial-gradient(ellipse 55% 50% at 8% 6%, #ebe8e1 0%, transparent 65%)",
    "radial-gradient(ellipse 50% 55% at 100% 32%, #c9a227 0%, transparent 65%)",
    "radial-gradient(ellipse 65% 55% at 18% 100%, #f5fffe 0%, transparent 68%)",
    "radial-gradient(ellipse 70% 65% at 0% 48%, #0b877d 0%, transparent 72%)",
    "radial-gradient(ellipse 75% 70% at 88% 88%, #0a7c76 0%, transparent 75%)",
  ].join(", "),
};

export const TENANT_MESH_STYLE: CSSProperties = {
  backgroundColor: "#f8fafc",
  backgroundImage: [
    "radial-gradient(ellipse 75% 70% at 18% 18%, #ffffff 0%, transparent 70%)",
    "radial-gradient(ellipse 65% 65% at 100% 24%, #118a84 0%, transparent 68%)",
    "radial-gradient(ellipse 80% 65% at 82% 100%, #eba800 0%, transparent 72%)",
    "radial-gradient(ellipse 70% 60% at 15% 100%, #fae078 0%, transparent 70%)",
  ].join(", "),
};