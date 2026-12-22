"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Ativa a revelação de elementos marcados com [data-reveal].
 *
 * Usa checagem por posição no scroll (com rAF) em vez de IntersectionObserver:
 * em scroll rápido, um observer pode pular um elemento inteiro e deixá-lo
 * invisível. O conteúdo também fica visível sem JS (fallback em <noscript>).
 */
export default function RevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    const restantes = new Set(
      Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")),
    );

    if (restantes.size === 0) return;

    const revelar = () => {
      const limite = window.innerHeight * 0.9;

      for (const el of restantes) {
        if (el.getBoundingClientRect().top < limite) {
          el.setAttribute("data-revealed", "true");
          restantes.delete(el);
        }
      }
    };

    let frame = 0;
    const agendar = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        revelar();
      });
    };

    revelar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);

    return () => {
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
