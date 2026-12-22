import Link from "next/link";
import { Button } from "@/components/ui/button";

const ENDERECO =
  "Avenida Tarumã, 1670, Praça 14 de Janeiro, Manaus - AM";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ENDERECO,
)}`;

export default function VisitCta() {
  return (
    <section
      aria-labelledby="visit-title"
      className="bg-ink py-24 text-ivory md:py-32"
    >
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light">
              <span className="h-px w-6 bg-brass" aria-hidden="true" />
              05 — Visite-nos
            </p>
            <h2
              id="visit-title"
              className="mt-6 max-w-[11ch] font-display text-[clamp(2.9rem,5.8vw,5.4rem)] font-normal leading-[0.95] tracking-[-0.04em] text-ivory"
            >
              A casa está aberta.
            </h2>
            <p className="mt-7 max-w-[46ch] text-[15.5px] font-light leading-[1.75] text-ivory/70">
              Você é nosso convidado. Venha como está — com sua história, sua
              dúvida e sua esperança. Há um lugar para você entre nós.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button
                asChild
                variant="brass"
                size="xl"
                className="gap-3 text-[10.5px] font-semibold uppercase tracking-[0.16em]"
              >
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Como chegar à igreja — abre o Google Maps em nova aba"
                >
                  Como chegar
                  <span aria-hidden="true" className="text-[14px] leading-none">
                    ↗
                  </span>
                </a>
              </Button>
              <Link
                href="/contato"
                className="hover-arrow inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:text-brass-light"
              >
                Horários e endereço
                <span aria-hidden="true" className="hover-arrow-target">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-ivory/15 lg:pl-12">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/50">
              Onde estamos
            </p>
            <p className="mt-5 font-display text-[clamp(1.9rem,3vw,3rem)] font-normal leading-[1.05] tracking-[-0.035em] text-ivory">
              Avenida Tarumã,
              <br />
              1670
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/65">
              Praça 14 de Janeiro
              <br />
              Manaus, AM — Brasil
            </p>
            <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-ivory/50">
              03°06′S · 59°59′W
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
