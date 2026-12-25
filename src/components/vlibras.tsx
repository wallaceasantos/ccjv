"use client";

import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { Accessibility } from "lucide-react";

const SCRIPT_URL = "https://vlibras.gov.br/app/vlibras-plugin.js";
const WIDGET_URL = "https://vlibras.gov.br/app";

/**
 * VLibras sob demanda: o script de terceiros (~pesado) só é baixado quando o
 * usuário clica no botão. Antes ele era carregado em toda página.
 */
export default function Vlibras() {
  const pathname = usePathname();
  const [carregando, setCarregando] = useState(false);
  const [ativo, setAtivo] = useState(false);

  const ativar = useCallback(() => {
    if (carregando) return;

    if (window.VLibras) {
      new window.VLibras.Widget(WIDGET_URL);
      window.VLibrasWidget?.open?.();
      setAtivo(true);
      return;
    }

    setCarregando(true);

    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;

    script.onload = () => {
      setCarregando(false);
      setAtivo(true);
      if (window.VLibras) {
        new window.VLibras.Widget(WIDGET_URL);
        window.VLibrasWidget?.open?.();
      }
    };

    script.onerror = () => setCarregando(false);

    document.body.appendChild(script);
  }, [carregando]);

  if (pathname === "/login" || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={ativar}
        aria-label="Ativar acessibilidade em Libras"
        title="Acessibilidade em Libras"
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ink/90 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory shadow-lg backdrop-blur transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
      >
        <Accessibility className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">
          {carregando ? "Carregando..." : ativo ? "Libras ativo" : "Libras"}
        </span>
      </button>

      <div vw="true" className="enabled">
        <div vw-access-button="true" className="active" />
        <div vw-plugin-wrapper="true">
          <div className="vw-plugin-top-wrapper" />
        </div>
      </div>
    </>
  );
}
