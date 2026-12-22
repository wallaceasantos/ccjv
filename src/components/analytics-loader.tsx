"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { config } from "@/lib/config";

const STORAGE_KEY = "cookie-consent";

function consentimentoAceito(): boolean {
  try {
    const valor = localStorage.getItem(STORAGE_KEY);
    return valor === "accepted" || valor === "true";
  } catch {
    return false;
  }
}

export default function AnalyticsLoader() {
  const pathname = usePathname();
  const gaId = config.gaMeasurementId;
  const [aceito, setAceito] = useState(false);

  useEffect(() => {
    setAceito(consentimentoAceito());

    const onConsent = (event: Event) => {
      const detalhe = (event as CustomEvent<string>).detail;
      setAceito(detalhe === "accepted");
    };

    window.addEventListener("ccjv:consent", onConsent);
    return () => window.removeEventListener("ccjv:consent", onConsent);
  }, []);

  const rotaPrivada = pathname === "/login" || pathname.startsWith("/admin");

  if (!gaId || !aceito || rotaPrivada) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
