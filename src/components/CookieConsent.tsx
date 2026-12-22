"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "cookie-consent";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    // "true" era o valor gravado pela versão anterior; conta como aceito.
    if (consent === "accepted" || consent === "rejected" || consent === "true") {
      return;
    }

    const timer = setTimeout(() => setIsVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const registrar = (valor: "accepted" | "rejected") => {
    localStorage.setItem(STORAGE_KEY, valor);
    setIsVisible(false);
    window.dispatchEvent(new CustomEvent("ccjv:consent", { detail: valor }));
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="cookie-enter fixed inset-x-4 bottom-4 z-[55] mx-auto max-w-3xl rounded-2xl border border-ivory/10 bg-ink/95 p-5 text-ivory shadow-2xl backdrop-blur-md md:bottom-6 md:p-6"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-ivory/70">
          Usamos cookies para melhorar sua experiência e entender como o site é
          usado. Saiba mais na{" "}
          <Link
            href="/politica-privacidade"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brass-light underline decoration-brass-light/40 underline-offset-4 transition-colors hover:text-ivory"
          >
            Política de Privacidade
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="light"
            size="sm"
            className="h-9 px-4 text-[10px] uppercase tracking-[0.14em] text-ivory hover:bg-ivory hover:text-ink"
            onClick={() => registrar("rejected")}
          >
            Recusar
          </Button>
          <Button
            type="button"
            variant="brass"
            size="sm"
            className="h-9 px-4 text-[10px] uppercase tracking-[0.14em]"
            onClick={() => registrar("accepted")}
          >
            Aceitar
          </Button>
        </div>
      </div>
    </div>
  );
}
