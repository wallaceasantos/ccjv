import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import DonationPanel from "@/components/doacoes/DonationPanel";

export const metadata: Metadata = {
  title: "Dízimos e Ofertas",
  description:
    "Contribua com os dízimos e ofertas da Comunidade Cristã Jesus é a Vitória via PIX ou transferência bancária.",
  alternates: { canonical: "/doacoes" },
};

export default function Doacoes() {
  return (
    <>
      <PageIntro
        tone="sand"
        eyebrow="Contribua — Dízimos e ofertas"
        title={
          <>
            Dízimos e <em>ofertas.</em>
          </>
        }
        description="Sua contribuição fortalece a obra de Deus e nos permite continuar levando esperança e transformação a cada vida."
        aside={
          <blockquote className="border-l-2 border-bronze/60 pl-6">
            <p className="font-display text-[clamp(1.9rem,3vw,2.9rem)] font-normal leading-[1.15] tracking-[-0.03em] text-ink">
              “Cada um contribua segundo propôs em seu coração, não com pesar,
              pois Deus ama a quem dá com alegria.”
            </p>
            <footer className="mt-4 text-[10px] uppercase tracking-[0.18em] text-bronze">
              2 Coríntios 9:7
            </footer>
          </blockquote>
        }
      />

      <section className="bg-ivory py-24 text-ink md:py-32">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                  Contribua
                </p>
                <h2 className="mt-5 max-w-[12ch] font-display text-[clamp(2.5rem,4.4vw,4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                  Uma igreja sustentada por muitas mãos.
                </h2>

                <p className="mt-6 max-w-[40ch] text-[15.5px] leading-[1.75] text-muted-foreground">
                  Cada oferta, grande ou pequena, ajuda a manter os encontros, o
                  cuidado pastoral e a presença da igreja na cidade.
                </p>
                <p className="mt-4 max-w-[40ch] text-[15.5px] leading-[1.75] text-muted-foreground">
                  Contribuições via PIX (CNPJ) ou transferência bancária.
                </p>

                <Link
                  href="/contato"
                  className="hover-arrow mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                >
                  Fale com a tesouraria
                  <span aria-hidden="true" className="hover-arrow-target">
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <DonationPanel />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
