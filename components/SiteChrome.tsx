"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/") || pathname === "/admin-login";
  return <>{!isAdmin && <Header />}<main>{children}</main>{!isAdmin && <Footer />}</>;
}
