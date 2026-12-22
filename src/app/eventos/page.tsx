import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Congressos, celebrações e encontros especiais da Comunidade Cristã Jesus é a Vitória.",
  alternates: { canonical: "/eventos" },
};

interface EventoFuturo {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  attendees: string;
}

interface EventoPassado {
  title: string;
  date: string;
  description: string;
}

const upcomingEvents: EventoFuturo[] = [
  {
    title: "Natal nos convida",
    date: "25 de dezembro, 2026",
    time: "19:00h",
    location: "Templo Principal",
    description: "Venha celebrar conosco o nascimento de Jesus Cristo.",
    category: "Celebração",
    attendees: "Membros da Igreja e Comunidade",
  },
];

const pastEvents: EventoPassado[] = [
  {
    title: "Congresso de Jovens",
    date: "26 e 27 de setembro, 2026",
    description: "Não somos o amanhã, somos o agora.",
  },
  {
    title: "37º Aniversário da CCJV",
    date: "20 e 21 de junho, 2026",
    description:
      "Mais que tempo, somamos 37 anos de impacto real, sonhos realizados e um legado que continua a iluminar gerações.",
  },
  {
    title: "13º Aniversário da Tarde da Vitória",
    date: "07 de julho, 2026",
    description:
      "O Deus da vitória nos sustenta há 13 anos. A celebração é d'Ele!",
  },
  {
    title: "Congresso de Homens",
    date: "29 e 30 de agosto, 2026",
    description:
      "A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza. 2 Coríntios 12:9",
  },
];

export default function Eventos() {
  return (
    <>
      <PageIntro
        tone="ink"
        eyebrow="Agenda — Eventos"
        title={
          <>
            Momentos que <em>reúnem.</em>
          </>
        }
        description="Congressos, celebrações e encontros especiais que marcam a vida da comunidade."
      />

      <section
        aria-labelledby="agenda-eventos-title"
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
                01 — Em destaque
              </p>
              <h2
                id="agenda-eventos-title"
                className="mt-5 max-w-[14ch] font-display text-[clamp(2.6rem,4.8vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink"
              >
                Na agenda.
              </h2>
            </div>

            <Link
              href="/agenda"
              className="hover-arrow inline-flex w-fit items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
            >
              Ver agenda semanal
              <span aria-hidden="true" className="hover-arrow-target">
                ↗
              </span>
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (
            <p className="mt-12 max-w-2xl border-t border-ink/10 pt-10 text-sm leading-relaxed text-ink/70">
              A programação dos próximos encontros está sendo preparada.
              Acompanhe a agenda semanal e nossas redes sociais para saber das
              novidades.
            </p>
          ) : (
            upcomingEvents.map((event) => (
              <article
                key={event.title}
                className="mt-12 grid gap-8 border-t border-ink/10 pt-10 lg:grid-cols-12 lg:gap-16"
              >
                <div className="lg:col-span-7">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.17em] text-bronze">
                    <span>{event.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{event.date}</span>
                  </p>
                  <h3 className="mt-4 max-w-[16ch] font-display text-[clamp(2.5rem,4.8vw,4.6rem)] font-normal leading-[0.98] tracking-[-0.04em] text-ink">
                    {event.title}
                  </h3>
                  <p className="mt-5 max-w-[48ch] text-[15.5px] leading-relaxed text-ink/75">
                    {event.description}
                  </p>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-ink/10 lg:pl-10">
                  <dl className="space-y-6">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.18em] text-bronze">
                        Horário
                      </dt>
                      <dd className="mt-1.5 font-display text-xl font-normal text-ink">
                        {event.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.18em] text-bronze">
                        Local
                      </dt>
                      <dd className="mt-1.5 font-display text-xl font-normal text-ink">
                        {event.location}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.18em] text-bronze">
                        Público
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-ink/70">
                        {event.attendees}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="bg-ivory py-24 text-ink md:py-32">
        <div className="shell">
          <div data-reveal>
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
              <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
              02 — Memórias
            </p>
            <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.6rem,4.8vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
              O que já vivemos.
            </h2>
          </div>

          <ol className="mt-12 border-t border-ink/10">
            {pastEvents.map((event) => (
              <li
                key={event.title}
                className="grid gap-4 border-b border-ink/10 py-8 lg:grid-cols-12 lg:gap-16"
              >
                <p className="text-[10px] uppercase tracking-[0.17em] text-bronze lg:col-span-3">
                  {event.date}
                </p>
                <div className="lg:col-span-9">
                  <h3 className="font-display text-2xl font-normal leading-tight tracking-[-0.025em] text-ink md:text-3xl">
                    {event.title}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink py-24 text-ivory md:py-32">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light">
              <span className="h-px w-6 bg-brass" aria-hidden="true" />
              Fique por dentro
            </p>
            <h2 className="mt-6 max-w-[15ch] font-display text-[clamp(2.8rem,5.4vw,5rem)] font-normal leading-[0.96] tracking-[-0.04em] text-ivory">
              A casa está sempre em movimento.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[15.5px] font-light leading-[1.75] text-ivory/70">
              Acompanhe a agenda semanal e nossas redes sociais para não perder os
              próximos encontros.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button
                asChild
                variant="brass"
                size="xl"
                className="gap-3 text-[10.5px] font-semibold uppercase tracking-[0.16em]"
              >
                <Link href="/agenda">
                  Ver agenda semanal
                  <span aria-hidden="true" className="text-[14px] leading-none">
                    ↗
                  </span>
                </Link>
              </Button>
              <a
                href={api.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-arrow inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:text-brass-light"
              >
                Seguir no Instagram
                <span aria-hidden="true" className="hover-arrow-target">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
