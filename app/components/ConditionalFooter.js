"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function ConditionalFooter() {
  const pathname = usePathname();
  
  // Daftar halaman yang TIDAK pakai footer
  const noFooterPages = ["/belajar"];
  
  // Cek apakah path saat ini dimulai dengan salah satu noFooterPages
  const hideFooter = noFooterPages.some(page => pathname.startsWith(page));
  
  // Kalau hideFooter true, return null (tidak render apa-apa)
  if (hideFooter) {
    return null;
  }
  
  return <Footer />;
}
