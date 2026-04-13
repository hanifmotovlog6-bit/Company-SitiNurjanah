// components/ClientLayout.tsx
"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function ClientLayout() {
  const pathname = usePathname();
  
  // Sembunyikan footer di semua halaman yang dimulai dengan /admin
  const hideFooter = pathname?.startsWith("/admin");

  return !hideFooter ? <Footer /> : null;
}