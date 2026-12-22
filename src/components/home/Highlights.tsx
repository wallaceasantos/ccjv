import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { DESTAQUES } from "@/lib/destaques";

const revealDelay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

const imageFitClass = (fit?: "cover" | "contain") =>
  `hover-zoom-target object-center ${
    fit === "contain" ? "object-contain" : "object-cover"
  }`;

export default function Highlights() {
  const destaques = DESTAQUES.filter((item) => item.active).slice(0, 3);
  if (destaques.length === 0) return null;

  const [principal, ...resto] = destaques;

  return (
    <section
      aria-labelledby="highlights-title"
      className="bg-sand py-24 text-ink md:py-32"
    >
      <div className="shell">
        <div
          className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          data-reveal
        >
          <div>
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
              <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
              03 — Em destaque
            </p>
            <h2
              id="highlights-title"
              className="mt-5 max-w-[14ch] font-display text-[clamp(2.6rem,4.8vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink"
            >
              Acontece na casa.
            </h2>
          </div>

          <Link
            href="/agenda"
            className="hover-arrow inline-flex w-fit items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
          >
            Ver agenda completa
            <span aria-hidden="true" className="hover-arrow-target">
              ↗
            </span>
          </Link>
        </div>

        <Link
          href={principal.href}
          className="hover-zoom hover-arrow group mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-16"
          data-reveal
          style={revealDelay(80)}
        >
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-ink lg:col-span-7">
            <Image
              src={principal.image}
              alt={principal.title}
              fill
              sizes="(min-width: 1024px) 700px, 100vw"
              className={imageFitClass(principal.imageFit)}
            />
          </div>

          <div className="lg:col-span-5">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.17em] text-bronze">
              <span>{principal.date}</span>
              {principal.frequency && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{principal.frequency}</span>
                </>
              )}
            </p>
            <h3 className="mt-4 max-w-[15ch] font-display text-[clamp(2rem,3.4vw,3.3rem)] font-normal leading-[0.98] tracking-[-0.035em] text-ink">
              {principal.title}
            </h3>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-ink/70">
              {principal.description}
            </p>
            <span className="mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors group-hover:border-ink">
              {principal.cta ?? "Conhecer encontro"}
              <span aria-hidden="true" className="hover-arrow-target">
                ↗
              </span>
            </span>
          </div>
        </Link>

        {resto.length > 0 && (
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {resto.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="hover-zoom group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className={imageFitClass(item.imageFit)}
                  />
                </div>
                <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.16em] text-bronze">
                  <span>{item.date}</span>
                  {item.frequency && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{item.frequency}</span>
                    </>
                  )}
                </p>
                <h3 className="mt-2 font-display text-2xl font-normal leading-tight tracking-[-0.025em] text-ink transition-colors group-hover:text-bronze md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-ink/65">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
