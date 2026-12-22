import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ProximoEncontro } from "@/lib/encontros";

interface HeroProps {
  proximo: ProximoEncontro;
}

const delay = (ms: number) =>
  ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

export default function Hero({ proximo }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-ivory"
    >
      <div className="hero-media absolute inset-0 -z-20">
        <Image
          src="/images/img_hero.jpg"
          alt="Emblema da Comunidade Cristã Jesus é a Vitória"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />

      <div className="shell relative z-10 pb-16 pt-32 md:pb-14 md:pt-40">
        <p
          className="hero-fade mb-5 flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light"
          style={delay(0)}
        >
          <span className="h-px w-8 bg-brass" aria-hidden="true" />
          Manaus · Amazonas
        </p>

        <h1
          id="hero-title"
          className="max-w-[1020px] font-display text-[clamp(3.5rem,9.4vw,9rem)] font-normal leading-[0.86] tracking-[-0.045em] text-ivory"
        >
          <span className="hero-line">
            <span>Jesus é a</span>
          </span>
          <span className="hero-line">
            <span>
              <em className="font-light italic text-brass-light">Vitória.</em>
            </span>
          </span>
        </h1>

        <p
          className="hero-fade mt-6 max-w-[39ch] text-[15.5px] font-light leading-[1.65] text-ivory/80 md:mt-7 md:text-[17px]"
          style={delay(260)}
        >
          Um lugar de fé, esperança e amor. Uma casa aberta para você, no
          coração da Praça 14.
        </p>

        <div
          className="hero-fade mt-7 flex flex-wrap items-center gap-5 md:mt-8 md:gap-7"
          style={delay(360)}
        >
          <Button
            asChild
            variant="brass"
            size="xl"
            className="gap-3 text-[10.5px] font-semibold uppercase tracking-[0.16em]"
          >
            <Link href="/ao-vivo">
              Assistir ao vivo
              <span aria-hidden="true" className="text-[14px] leading-none">
                →
              </span>
            </Link>
          </Button>

          <Link
            href="/nossa-historia"
            className="hover-arrow inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:text-brass-light"
          >
            Conheça a igreja
            <span aria-hidden="true" className="hover-arrow-target">
              ↗
            </span>
          </Link>
        </div>

        <div
          className="hero-fade mt-9 flex flex-col gap-5 border-t border-ivory/15 pt-4 text-[10px] uppercase tracking-[0.19em] text-ivory/50 sm:flex-row sm:items-end sm:justify-between md:mt-14"
          style={delay(480)}
        >
          <div>
            <span className="block">Próximo encontro</span>
            <strong className="mt-1.5 block text-[11px] font-medium tracking-[0.14em] text-ivory">
              {proximo.diaLabel} · {proximo.hora}
            </strong>
          </div>
          <div className="sm:text-right">
            <span className="block">Onde estamos</span>
            <strong className="mt-1.5 block text-[11px] font-medium tracking-[0.14em] text-ivory">
              Av. Tarumã, 1670 · Praça 14
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}
