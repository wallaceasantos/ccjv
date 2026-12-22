import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: "Calendário 2026",
  description:
    "Datas comemorativas, eventos e celebrações da Comunidade Cristã Jesus é a Vitória em 2026.",
  alternates: { canonical: "/calendario-2026" },
};

interface DataCalendario {
  day: string;
  description: string;
  type: string;
}

interface MesCalendario {
  month: string;
  dates: DataCalendario[];
}

const events: MesCalendario[] = [
  {
    month: "Janeiro",
    dates: [
      {
        day: "01",
        description:
          "Dia de Ano Novo, Confraternização Universal, Dia Mundial da Saúde",
        type: "feriado",
      },
    ],
  },
  {
    month: "Fevereiro",
    dates: [
      {
        day: "16 e 17",
        description:
          "Feriado de Carnaval - Estudo Bíblico ou Serviço Social (Programação a definir)",
        type: "feriado",
      },
    ],
  },
  {
    month: "Março",
    dates: [
      { day: "06", description: "Chá de Mulheres", type: "evento" },
      { day: "07 e 08", description: "Congresso de Mulheres", type: "evento" },
      {
        day: "08",
        description: "Dia Internacional da Mulher",
        type: "comemorativo",
      },
    ],
  },
  {
    month: "Abril",
    dates: [
      {
        day: "03",
        description: "Paixão de Cristo (Estudo Bíblico)",
        type: "feriado",
      },
      { day: "05", description: "Páscoa", type: "feriado" },
      { day: "13", description: "Dia dos Jovens", type: "comemorativo" },
      { day: "21", description: "Tiradentes", type: "feriado" },
      { day: "30", description: "Dia Nacional da Mulher", type: "comemorativo" },
    ],
  },
  {
    month: "Maio",
    dates: [
      { day: "01", description: "Dia do Trabalhador", type: "feriado" },
      {
        day: "10",
        description: "Dia das Mães (2º Domingo)",
        type: "comemorativo",
      },
      {
        day: "13",
        description: "Dia da Libertação dos Escravos",
        type: "comemorativo",
      },
    ],
  },
  {
    month: "Junho",
    dates: [
      { day: "04", description: "Corpus Christi", type: "feriado" },
      {
        day: "12",
        description: "Dia dos Namorados (Culto de Casais)",
        type: "evento",
      },
      {
        day: "14",
        description: "Dia do Pastor (2º Domingo)",
        type: "comemorativo",
      },
      { day: "18", description: "Semana Nacional de Oração", type: "evento" },
      {
        day: "20 e 21",
        description: "37º Aniversário da CCJV",
        type: "festa",
      },
    ],
  },
  {
    month: "Julho",
    dates: [
      {
        day: "07",
        description: "13º Aniversário da Tarde da Vitória",
        type: "festa",
      },
      { day: "09", description: "Dia do Diácono", type: "comemorativo" },
    ],
  },
  {
    month: "Agosto",
    dates: [
      { day: "05", description: "Dia do Presbítero", type: "comemorativo" },
      { day: "09", description: "Dia dos Pais (2º Domingo)", type: "comemorativo" },
      { day: "29 e 30", description: "Congresso de Homens", type: "evento" },
    ],
  },
  {
    month: "Setembro",
    dates: [
      { day: "01 a 07", description: "Semana da Pátria", type: "comemorativo" },
      {
        day: "13",
        description: "Dia de Missões (2º Domingo)",
        type: "comemorativo",
      },
      { day: "20", description: "Dia da EBD (3º Domingo)", type: "comemorativo" },
      { day: "26 e 27", description: "Congresso de Jovens", type: "evento" },
      { day: "30", description: "Dia da Secretária", type: "comemorativo" },
    ],
  },
  {
    month: "Outubro",
    dates: [
      {
        day: "12",
        description: "Dia das Crianças (Festa ou Passeio a definir)",
        type: "festa",
      },
      { day: "15", description: "Dia dos Professores", type: "comemorativo" },
      { day: "24", description: "Aniversário de Manaus", type: "feriado" },
      {
        day: "31",
        description: "Dia da Reforma Protestante",
        type: "comemorativo",
      },
      {
        day: "Programação a definir",
        description: "Início do ensaio da Cantata de Natal",
        type: "evento",
      },
    ],
  },
  {
    month: "Novembro",
    dates: [
      { day: "02", description: "Dia de Finados", type: "feriado" },
      { day: "19", description: "Dia da Bandeira", type: "comemorativo" },
      { day: "20", description: "Consciência Negra", type: "comemorativo" },
      {
        day: "22",
        description: "Culto de Gratidão a Deus de Homens e Mulheres",
        type: "evento",
      },
    ],
  },
  {
    month: "Dezembro",
    dates: [
      {
        day: "13",
        description: "Dia da Bíblia (2º Domingo)",
        type: "comemorativo",
      },
      { day: "18", description: "Confraternização da CCJV", type: "festa" },
      {
        day: "20",
        description: "Culto de Gratidão pelo Aniversário do Templo Central",
        type: "festa",
      },
      { day: "25", description: "Natal", type: "feriado" },
      { day: "31", description: "Fim de Ano", type: "feriado" },
    ],
  },
];

const TIPOS: Record<string, { label: string; dot: string }> = {
  feriado: { label: "Feriado", dot: "bg-destructive" },
  festa: { label: "Festa", dot: "bg-brass" },
  evento: { label: "Evento", dot: "bg-river" },
  comemorativo: { label: "Data especial", dot: "bg-bronze" },
};

function tipoDe(type: string) {
  return TIPOS[type] ?? { label: type, dot: "bg-muted-foreground" };
}

export default function Calendario2026() {
  return (
    <>
      <PageIntro
        tone="ink"
        eyebrow="Agenda — 2026"
        title={
          <>
            O ano na <em>casa.</em>
          </>
        }
        description="Datas comemorativas, eventos e celebrações da Comunidade Cristã Jesus é a Vitória em 2026."
        aside={
          <div className="text-left lg:text-right">
            <p className="font-display text-[clamp(7rem,15vw,14rem)] font-normal leading-none tracking-[-0.07em] text-brass-light/90">
              2026
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-ivory/50">
              Manaus · Amazonas
            </p>
          </div>
        }
      />

      <section className="bg-ivory py-24 text-ink md:py-32">
        <div className="shell">
          <h2 className="sr-only">Calendário de 2026 por mês</h2>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                  Navegue por mês
                </p>

                <nav
                  aria-label="Meses do calendário"
                  className="mt-5 grid grid-cols-3 gap-x-4 gap-y-2 lg:grid-cols-1"
                >
                  {events.map((month, index) => (
                    <a
                      key={month.month}
                      href={`#mes-${index + 1}`}
                      className="w-fit text-[11px] uppercase tracking-[0.13em] text-ink/60 transition-colors hover:text-ink"
                    >
                      {month.month}
                    </a>
                  ))}
                </nav>

                <div className="mt-8 border-t border-ink/10 pt-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                    Legenda
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {["feriado", "festa", "evento", "comemorativo"].map(
                      (type) => {
                        const tipo = tipoDe(type);
                        return (
                          <li
                            key={type}
                            className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.12em] text-ink/60"
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${tipo.dot}`}
                              aria-hidden="true"
                            />
                            {tipo.label}
                          </li>
                        );
                      },
                    )}
                  </ul>
                </div>

                <Link
                  href="/agenda"
                  className="hover-arrow mt-8 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                >
                  Ver agenda semanal
                  <span aria-hidden="true" className="hover-arrow-target">
                    ↗
                  </span>
                </Link>
              </div>
            </aside>

            <div className="lg:col-span-9">
              {events.map((month, index) => (
                <section
                  key={month.month}
                  id={`mes-${index + 1}`}
                  aria-labelledby={`mes-title-${index + 1}`}
                  className="scroll-mt-28 border-t border-ink/10 py-10 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h2
                      id={`mes-title-${index + 1}`}
                      className="font-display text-3xl font-normal tracking-[-0.03em] text-ink md:text-4xl"
                    >
                      {month.month}
                    </h2>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-bronze">
                      {String(index + 1).padStart(2, "0")} / 12
                    </span>
                  </div>

                  <div className="mt-5">
                    {month.dates.map((date) => {
                      const tipo = tipoDe(date.type);
                      return (
                        <div
                          key={`${date.day}-${date.description}`}
                          className="grid gap-2 border-t border-ink/10 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
                        >
                          <p className="font-display text-xl font-normal leading-tight tabular-nums text-ink md:text-2xl">
                            {date.day}
                          </p>
                          <div>
                            <p className="text-[15px] leading-relaxed text-ink/80">
                              {date.description}
                            </p>
                            <span className="mt-1.5 inline-flex items-center gap-2 text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${tipo.dot}`}
                                aria-hidden="true"
                              />
                              {tipo.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
