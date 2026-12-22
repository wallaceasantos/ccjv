import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <PageIntro
      tone="ink"
      eyebrow="Erro 404"
      title={
        <>
          Página não <em>encontrada.</em>
        </>
      }
      description="O endereço que você procurou não existe, mas a casa continua aberta. Escolha um dos caminhos abaixo."
      aside={
        <div className="text-left lg:text-right" aria-hidden="true">
          <p className="font-display text-[clamp(7rem,16vw,15rem)] font-normal leading-none tracking-[-0.08em] text-brass-light/35">
            404
          </p>
        </div>
      }
    >
      <div className="flex flex-wrap items-center gap-6">
        <Button
          asChild
          variant="brass"
          size="xl"
          className="gap-3 text-[10.5px] font-semibold uppercase tracking-[0.16em]"
        >
          <Link href="/">
            Voltar para o início
            <span aria-hidden="true" className="text-[14px] leading-none">
              ↗
            </span>
          </Link>
        </Button>
        <Link
          href="/conteudos"
          className="hover-arrow inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:text-brass-light"
        >
          Ver conteúdos
          <span aria-hidden="true" className="hover-arrow-target">
            ↗
          </span>
        </Link>
        <Link
          href="/contato"
          className="inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory/70 transition-colors hover:border-ivory hover:text-brass-light"
        >
          Fale conosco
        </Link>
      </div>
    </PageIntro>
  );
}
