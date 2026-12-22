import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";

const revealDelay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Welcome() {
  return (
    <section
      aria-labelledby="welcome-title"
      className="bg-ivory py-24 text-ink md:py-32"
    >
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <div data-reveal>
              <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                01 — A casa
              </p>
              <h2
                id="welcome-title"
                className="mt-6 max-w-[13ch] font-display text-[clamp(2.7rem,5.1vw,4.7rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink"
              >
                Uma casa aberta, uma fé que se vive{" "}
                <em className="font-light italic text-bronze">junto.</em>
              </h2>
            </div>

            <p className="mt-7 max-w-[54ch] text-[15.5px] leading-[1.78] text-muted-foreground">
              Há mais de três décadas, a Comunidade Cristã Jesus é a Vitória é um
              lugar de oração, acolhimento e esperança no coração de Manaus. Aqui,
              cada pessoa é convidada a chegar como está — e a caminhar
              acompanhada.
            </p>

            <div className="mt-7 flex flex-col gap-1">
              <strong className="text-sm font-medium text-ink">
                Missionária Presidente Ruth Almeida de Oliveira
              </strong>
              <span className="text-[9.5px] uppercase tracking-[0.17em] text-muted-foreground">
                Comunidade Cristã Jesus é a Vitória
              </span>
            </div>

            <Link
              href="/nossa-historia"
              className="hover-arrow mt-7 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-river transition-colors hover:text-ink"
            >
              Conheça a nossa história
              <span aria-hidden="true" className="hover-arrow-target">
                ↗
              </span>
            </Link>
          </div>

          <figure
            className="relative mx-auto w-full max-w-[455px] lg:col-span-5 lg:ml-auto"
            data-reveal
            style={revealDelay(80)}
          >
            <div className="hover-zoom rounded-t-full rounded-b-2xl border border-brass/70 p-3 md:p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl bg-sand">
                <Image
                  src="/images/afternoon-victory.jpg"
                  alt="Comunidade em adoração na Tarde da Vitória"
                  fill
                  sizes="(min-width: 1024px) 455px, (min-width: 640px) 70vw, 88vw"
                  className="hover-zoom-target object-cover object-center"
                />
              </div>
            </div>
            <figcaption className="mt-7 flex flex-col gap-1.5 text-[10px] uppercase tracking-[0.15em] text-muted-foreground sm:flex-row sm:justify-between">
              <span>Vida em comunidade</span>
              <span className="text-bronze">
                Tarde da Vitória · Terças, 15h
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
