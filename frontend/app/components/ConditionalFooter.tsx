"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function ConditionalFooter() {
  const pathname = usePathname();

  // Hide footer on auth and watch pages
  if (pathname === "/auth" || pathname === "/watch") {
    return null;
  }

  return <Footer />;
}
