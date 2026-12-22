import Link from "next/link";
import { ENCONTROS } from "@/lib/encontros";

export default function Schedule() {
  return (
    <section
      aria-label="Encontros da semana"
      className="bg-ink py-24 text-ivory md:py-28"
    >
      <div className="shell">
        <h2
          className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light"
          data-reveal
        >
          <span className="h-px w-6 bg-brass" aria-hidden="true" />
          02 — Encontros
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-px border border-ivory/15 bg-ivory/15 md:grid-cols-2 xl:grid-cols-4">
          {ENCONTROS.map((encontro) => (
            <Link
              key={encontro.titulo}
              href={encontro.href}
              className="group block bg-ink p-6 transition-colors hover:bg-ink-soft focus-visible:bg-ink-soft"
            >
              <span className="text-[10px] uppercase tracking-[0.18em] text-ivory/50">
                {encontro.diaLabel}
              </span>
              <h3 className="mt-3 font-display text-2xl font-normal leading-none tracking-[-0.02em] text-ivory transition-colors group-hover:text-brass-light">
                {encontro.titulo}
              </h3>
              <span className="mt-5 block text-[11px] uppercase tracking-[0.17em] text-brass-light">
                {encontro.hora}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/15 pt-5 text-[10px] uppercase tracking-[0.14em] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <span>Todos os encontros são abertos a quem chegar.</span>
          <Link
            href="/agenda"
            className="hover-arrow inline-flex items-center gap-2 text-ivory transition-colors hover:text-brass-light"
          >
            Ver agenda completa
            <span aria-hidden="true" className="hover-arrow-target">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
