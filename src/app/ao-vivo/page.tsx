import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import LivePlayer from "@/components/ao-vivo/LivePlayer";
import { api } from "@/lib/api";

export const metadata: Metadata = {
  title: "Ao Vivo",
  description:
    "Acompanhe os cultos e transmissões ao vivo da Comunidade Cristã Jesus é a Vitória.",
  alternates: { canonical: "/ao-vivo" },
};

const TRANSMISSOES = [
  { dia: "Domingo", titulo: "Culto de Celebração", hora: "18h30" },
  { dia: "Quinta-feira", titulo: "Culto de Cura e Libertação", hora: "19h00" },
  { dia: "Sábado", titulo: "Campanha do Resgate", hora: "19h00" },
];

const REDES = [
  {
    label: "YouTube",
    descricao: "Cultos ao vivo e gravados, mensagens e momentos da comunidade.",
    href: api.social.youtube,
  },
  {
    label: "Instagram",
    descricao: "Stories, reels e o dia a dia da casa.",
    href: api.social.instagram,
  },
  {
    label: "Facebook",
    descricao: "Transmissões, fotos dos encontros e mensagens inspiradoras.",
    href: api.social.facebook,
  },
];

export default function AoVivo() {
  return (
    <>
      <PageIntro
        tone="ink"
        eyebrow="Ao vivo — Transmissões"
        title={
          <>
            Onde quer que você <em>esteja.</em>
          </>
        }
        description="Participe dos nossos cultos ao vivo ou reassista às transmissões. A casa está aberta também online."
        aside={<LivePlayer />}
      />

      <section className="bg-ivory py-24 text-ink md:py-32">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div data-reveal>
                <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                  Transmissões
                </p>
                <h2 className="mt-5 max-w-[11ch] font-display text-[clamp(2.5rem,4.4vw,4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                  Quando estamos online.
                </h2>
              </div>

              <ul className="mt-9 border-t border-ink/10">
                {TRANSMISSOES.map((item) => (
                  <li
                    key={item.titulo}
                    className="border-b border-ink/10 py-5"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[10px] uppercase tracking-[0.17em] text-bronze">
                        {item.dia}
                      </span>
                      <span className="font-display text-xl font-normal tabular-nums text-ink">
                        {item.hora}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-normal leading-tight tracking-[-0.025em] text-ink">
                      {item.titulo}
                    </h3>
                  </li>
                ))}
              </ul>

              <p className="mt-6 max-w-[38ch] text-sm leading-relaxed text-muted-foreground">
                Nem todos os cultos são transmitidos ao vivo. Acompanhe nossas
                redes sociais para saber quando haverá transmissão.
              </p>

              <Link
                href="/agenda"
                className="hover-arrow mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
              >
                Ver agenda completa
                <span aria-hidden="true" className="hover-arrow-target">
                  ↗
                </span>
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div data-reveal>
                <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                  Redes
                </p>
                <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.5rem,4.4vw,4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                  A casa também está nas redes.
                </h2>
              </div>

              <ul className="mt-9 border-t border-ink/10">
                {REDES.map((rede) => (
                  <li key={rede.label} className="border-b border-ink/10">
                    <a
                      href={rede.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-arrow group flex items-start justify-between gap-6 py-6"
                    >
                      <div>
                        <h3 className="font-display text-2xl font-normal tracking-[-0.025em] text-ink transition-colors group-hover:text-river">
                          {rede.label}
                        </h3>
                        <p className="mt-1.5 max-w-[48ch] text-sm leading-relaxed text-muted-foreground">
                          {rede.descricao}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="hover-arrow-target pt-1 text-xl text-bronze"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
