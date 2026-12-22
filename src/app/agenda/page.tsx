import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Agenda Semanal",
  description:
    "Momentos semanais de adoração, oração e comunhão na Comunidade Cristã Jesus é a Vitória.",
  alternates: { canonical: "/agenda" },
};

interface Atividade {
  diaSemana: number;
  hora: string;
  titulo: string;
  descricao: string;
  detalhe?: string;
}

const DIAS = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

const ATIVIDADES: Atividade[] = [
  {
    diaSemana: 0,
    hora: "08h20",
    titulo: "Escola Bíblica Dominical",
    descricao:
      "A Bíblia é o mapa, e a EBD é o lugar onde aprendemos a ler cada rota.",
  },
  {
    diaSemana: 0,
    hora: "18h30",
    titulo: "Culto de Celebração",
    descricao:
      "Não é sobre o que temos, é sobre quem temos: um Deus digno de toda celebração!",
  },
  {
    diaSemana: 0,
    hora: "18h30",
    titulo: "Culto de Missões",
    descricao:
      "Não é sobre ir longe, é sobre ir onde o Senhor Jesus Cristo mandar!",
    detalhe: "Último domingo do mês",
  },
  {
    diaSemana: 0,
    hora: "18h30",
    titulo: "Culto de Santa Ceia",
    descricao:
      "A cruz nos une, o sangue nos purifica, e a ceia nos alinha com o céu!",
    detalhe: "Primeiro domingo do mês",
  },
  {
    diaSemana: 1,
    hora: "19h00",
    titulo: "Oração",
    descricao:
      "Quem ora não está sozinho, está em audiência com o Rei dos reis!",
  },
  {
    diaSemana: 2,
    hora: "15h00",
    titulo: "Tarde da Vitória",
    descricao:
      "Cada testemunho nesta tarde é a prova de que o Senhor Jesus Cristo ainda faz milagres.",
  },
  {
    diaSemana: 4,
    hora: "19h00",
    titulo: "Culto de Cura e Libertação",
    descricao:
      "Não é só um culto, é um encontro com o Senhor Jesus Cristo que cura, liberta e transforma.",
  },
  {
    diaSemana: 5,
    hora: "18h30",
    titulo: "Evangelismo",
    descricao:
      "Evangelizar não é uma opção, é a resposta de quem foi salvo.",
  },
  {
    diaSemana: 5,
    hora: "21h00",
    titulo: "Vigília",
    descricao:
      "Como os atalaias, estaremos de pé até que a luz da Tua glória nos alcance.",
    detalhe: "Última sexta-feira do mês",
  },
  {
    diaSemana: 6,
    hora: "08h00",
    titulo: "Consagração",
    descricao:
      "Quando você se consagra, o céu se move e a terra reconhece quem você pertence.",
  },
  {
    diaSemana: 6,
    hora: "19h00",
    titulo: "Campanha do Resgate",
    descricao:
      "O que estava perdido agora respira. O Pai mandou preparar a festa da sua volta!",
  },
];

export default function Agenda() {
  const grupos = DIAS.map((diaLabel, diaSemana) => ({
    diaLabel,
    atividades: ATIVIDADES.filter(
      (atividade) => atividade.diaSemana === diaSemana,
    ).sort((a, b) => a.hora.localeCompare(b.hora)),
  })).filter((grupo) => grupo.atividades.length > 0);

  return (
    <>
      <PageIntro
        tone="sand"
        eyebrow="Agenda — A semana"
        title={
          <>
            A semana na <em>casa.</em>
          </>
        }
        description="Momentos semanais de adoração, oração e comunhão. Todos são bem-vindos."
        aside={
          <figure className="relative mx-auto w-full max-w-[440px]">
            <div className="rounded-t-full rounded-b-2xl border border-brass/70 p-3 md:p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl bg-sand">
                <Image
                  src="/images/healing-service.jpg"
                  alt="Comunidade em adoração"
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, (min-width: 640px) 70vw, 88vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
            <figcaption className="mt-7 flex flex-col gap-1.5 text-[10px] uppercase tracking-[0.15em] text-bronze sm:flex-row sm:justify-between">
              <span>Vida em comunidade</span>
              <span>Cura e Libertação · Quintas, 19h</span>
            </figcaption>
          </figure>
        }
      />

      <section
        aria-labelledby="horarios-title"
        className="bg-ivory py-24 text-ink md:py-32"
      >
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28" data-reveal>
                <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                  Encontros
                </p>
                <h2
                  id="horarios-title"
                  className="mt-5 max-w-[11ch] font-display text-[clamp(2.6rem,4.4vw,4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink"
                >
                  Horários da semana.
                </h2>
                <p className="mt-5 max-w-[35ch] text-sm leading-relaxed text-muted-foreground">
                  A casa está aberta em vários momentos da semana. Escolha o que
                  combina com o seu ritmo e venha como está.
                </p>

                <Link
                  href="/eventos"
                  className="hover-arrow mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                >
                  Ver eventos especiais
                  <span aria-hidden="true" className="hover-arrow-target">
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              {grupos.map((grupo) => (
                <div
                  key={grupo.diaLabel}
                  className="border-t border-ink/10 py-7 first:border-t-0 first:pt-0"
                >
                  <h3 className="font-display text-3xl font-normal tracking-[-0.03em] text-ink md:text-4xl">
                    {grupo.diaLabel}
                  </h3>

                  <div className="mt-5 space-y-6">
                    {grupo.atividades.map((atividade) => (
                      <div
                        key={`${atividade.titulo}-${atividade.hora}`}
                        className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-6"
                      >
                        <div>
                          <span className="font-display text-xl font-normal tabular-nums text-ink">
                            {atividade.hora}
                          </span>
                          {atividade.detalhe && (
                            <span className="mt-1 block text-[9.5px] uppercase tracking-[0.14em] text-bronze">
                              {atividade.detalhe}
                            </span>
                          )}
                        </div>

                        <div>
                          <h4 className="font-display text-xl font-normal leading-tight tracking-[-0.02em] text-ink md:text-2xl">
                            {atividade.titulo}
                          </h4>
                          <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                            {atividade.descricao}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="agenda-cta-title"
        className="relative isolate overflow-hidden bg-ink py-24 text-ivory md:py-32"
      >
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/afternoon-victory.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-ink/80" aria-hidden="true" />

        <div className="shell relative">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light">
              <span className="h-px w-6 bg-brass" aria-hidden="true" />
              Venha adorar conosco
            </p>
            <h2
              id="agenda-cta-title"
              className="mt-6 max-w-[12ch] font-display text-[clamp(2.8rem,5.4vw,5rem)] font-normal leading-[0.96] tracking-[-0.04em] text-ivory"
            >
              Há um lugar para você.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[15.5px] font-light leading-[1.75] text-ivory/70">
              Todos são bem-vindos em nossa casa de oração. Cada momento de
              adoração é uma oportunidade de crescer na fé e experimentar o amor
              de Deus em comunidade.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button
                asChild
                variant="brass"
                size="xl"
                className="gap-3 text-[10.5px] font-semibold uppercase tracking-[0.16em]"
              >
                <Link href="/contato">
                  Visite-nos
                  <span aria-hidden="true" className="text-[14px] leading-none">
                    ↗
                  </span>
                </Link>
              </Button>
              <Link
                href="/pedidos-oracao"
                className="hover-arrow inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:text-brass-light"
              >
                Envie um pedido de oração
                <span aria-hidden="true" className="hover-arrow-target">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
