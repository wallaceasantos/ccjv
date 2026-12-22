"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/layout/PageIntro";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Erro na aplicação:", error);
  }, [error]);

  return (
    <PageIntro
      tone="ivory"
      eyebrow="Erro inesperado"
      title={
        <>
          Algo saiu do <em>eixo.</em>
        </>
      }
      description="Não foi possível carregar esta página. Tente novamente — se o problema continuar, fale com a nossa equipe."
    >
      <div className="flex flex-wrap items-center gap-6">
        <Button
          type="button"
          onClick={reset}
          variant="brass"
          size="xl"
          className="gap-3 text-[10.5px] font-semibold uppercase tracking-[0.16em]"
        >
          Tentar novamente
          <span aria-hidden="true" className="text-[14px] leading-none">
            ↻
          </span>
        </Button>
        <Link
          href="/"
          className="hover-arrow inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
        >
          Voltar para o início
          <span aria-hidden="true" className="hover-arrow-target">
            ↗
          </span>
        </Link>
      </div>
    </PageIntro>
  );
}
