import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";
import { Providers } from "./providers";
import { AuthStatus } from "@/components/auth-status";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = {
  title: "Hotel PMS Dashboard",
  description: "Hotel Property Management System for hotel operations.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <Providers>
          <div className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
              <Link href="/" className="font-semibold text-slate-900">
                Hotel PMS
              </Link>
              <Navigation />
              <div className="hidden items-center md:flex">
                <AuthStatus />
              </div>
            </div>
          </div>
          {children}
        </Providers>
      </body>
    </html>
  );
}
