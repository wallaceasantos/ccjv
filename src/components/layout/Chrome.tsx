"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

interface ChromeProps {
  header: ReactNode;
  footer: ReactNode;
  consent: ReactNode;
  children: ReactNode;
}

export default function Chrome({
  header,
  footer,
  consent,
  children,
}: ChromeProps) {
  const pathname = usePathname();
  const semChromePublico =
    pathname === "/login" || pathname.startsWith("/admin");

  return (
    <div className="flex min-h-[100svh] flex-col">
      {!semChromePublico && header}
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      {!semChromePublico && footer}
      {!semChromePublico && consent}
    </div>
  );
}
