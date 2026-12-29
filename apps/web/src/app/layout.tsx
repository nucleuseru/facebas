import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "facebas",
  description: "facebas web application powered by Next.js and Convex.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
