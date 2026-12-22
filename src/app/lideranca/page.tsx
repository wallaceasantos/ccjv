import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: "Liderança",
  description:
    "Conheça a liderança e as pessoas que servem na Comunidade Cristã Jesus é a Vitória.",
  alternates: { canonical: "/lideranca" },
};

interface Lider {
  nome: string;
  cargo: string;
  imagem: string;
  grupo: string;
}

const LIDERES: Lider[] = [
  {
    nome: "Missionária Ruth Almeida de Oliveira",
    cargo: "Presidente",
    imagem: "/images/leader-female-1.jpg",
    grupo: "Liderança Principal",
  },
  {
    nome: "Pastor Francisco Alberto Coelho de Oliveira",
    cargo: "Vice-presidente",
    imagem: "/images/leader-male-1.jpg",
    grupo: "Liderança Principal",
  },
  {
    nome: "Pastor Jorge Secaf Neto",
    cargo: "Pastor Auxiliar",
    imagem: "/images/leader-male-2.jpg",
    grupo: "Liderança Principal",
  },
  {
    nome: "Ruberci Almeida de Oliveira",
    cargo: "Presbítero",
    imagem: "/images/leader-male-3.jpg",
    grupo: "Corpo Ministerial",
  },
  {
    nome: "Nilson Vieira de Vasconcelos",
    cargo: "Diácono",
    imagem: "/images/leader-male-4.jpg",
    grupo: "Diáconos",
  },
  {
    nome: "Magno Leão Lemos Morel",
    cargo: "Diácono",
    imagem: "/images/leader-male-5.jpg",
    grupo: "Diáconos",
  },
  {
    nome: "Vera Lúcia Falcão de Almeida",
    cargo: "Diácona",
    imagem: "/images/leader-female-2.jpg",
    grupo: "Diáconos",
  },
  {
    nome: "José Antônio Pereira do Val",
    cargo: "Auxiliar da Palavra",
    imagem: "/images/leader-male-6.jpg",
    grupo: "Auxiliares",
  },
  {
    nome: "Rubenilson Almeida de Oliveira",
    cargo: "Auxiliar da Palavra",
    imagem: "/images/leader-male-7.jpg",
    grupo: "Auxiliares",
  },
  {
    nome: "Raimundo Caldas",
    cargo: "Porteiro",
    imagem: "/images/leader-male-8.jpg",
    grupo: "Porteiros",
  },
  {
    nome: "Ubiratan Oliveira",
    cargo: "Porteiro",
    imagem: "/images/leader-male-9.jpg",
    grupo: "Porteiros",
  },
  {
    nome: "Alexandrina Anunciação",
    cargo: "Obreira",
    imagem: "/images/leader-female-3.jpg",
    grupo: "Obreiros",
  },
  {
    nome: "Rosimeire Firmino",
    cargo: "Obreira",
    imagem: "/images/leader-female-4.jpg",
    grupo: "Obreiros",
  },
  {
    nome: "Francisca Souza",
    cargo: "Obreira",
    imagem: "/images/leader-female-5.jpg",
    grupo: "Obreiros",
  },
  {
    nome: "Davi Alfredo",
    cargo: "Obreiro",
    imagem: "/images/leader-male-10.jpg",
    grupo: "Obreiros",
  },
  {
    nome: "Lucia Maria do Nascimento",
    cargo: "Secretária",
    imagem: "/images/leader-female-6.jpg",
    grupo: "Administração",
  },
  {
    nome: "Marluce Oliveira Paiva",
    cargo: "Secretária",
    imagem: "/images/leader-female-7.jpg",
    grupo: "Administração",
  },
];

const GRUPOS = [
  "Corpo Ministerial",
  "Diáconos",
  "Auxiliares",
  "Porteiros",
  "Obreiros",
  "Administração",
];

function RetratoPrincipal({ lider }: { lider: Lider }) {
  return (
    <figure className="flex items-center gap-5 md:block">
      <div className="w-24 shrink-0 rounded-t-full rounded-b-2xl border border-brass/60 p-1.5 md:w-full md:p-2 lg:p-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl bg-sand">
          <Image
            src={lider.imagem}
            alt={`${lider.nome} — ${lider.cargo}`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 30vw, 24vw"
            className="object-cover object-center"
          />
        </div>
      </div>
      <figcaption className="mt-0 md:mt-5">
        <h3 className="max-w-[17ch] font-display text-lg font-normal leading-tight tracking-[-0.02em] text-ink md:text-2xl">
          {lider.nome}
        </h3>
        <p className="mt-2 text-[10px] uppercase tracking-[0.17em] text-bronze">
          {lider.cargo}
        </p>
      </figcaption>
    </figure>
  );
}

function RetratoDiretorio({ lider }: { lider: Lider }) {
  return (
    <figure>
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand">
        <Image
          src={lider.imagem}
          alt={`${lider.nome} — ${lider.cargo}`}
          fill
          sizes="(min-width: 1024px) 250px, (min-width: 640px) 30vw, 45vw"
          className="portrait-muted object-cover object-center"
        />
      </div>
      <figcaption className="mt-3">
        <h4 className="font-display text-[17px] font-normal leading-tight tracking-[-0.015em] text-ink">
          {lider.nome}
        </h4>
        <p className="mt-1.5 text-[9.5px] uppercase tracking-[0.16em] text-bronze">
          {lider.cargo}
        </p>
      </figcaption>
    </figure>
  );
}

export default function Lideranca() {
  const principais = LIDERES.filter(
    (lider) => lider.grupo === "Liderança Principal",
  );
  const gruposDeServico = new Set(LIDERES.map((lider) => lider.grupo)).size;

  return (
    <>
      <PageIntro
        tone="ink"
        eyebrow="A igreja — Liderança"
        title={
          <>
            Gente que <em>serve.</em>
          </>
        }
        description="Conheça as pessoas que caminham à frente da nossa comunidade — e as muitas mãos que fazem a casa acontecer."
      >
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-ivory/50">
          <span>{LIDERES.length} pessoas</span>
          <span>{gruposDeServico} frentes de serviço</span>
          <span>Uma só casa</span>
        </div>
      </PageIntro>

      <section
        aria-labelledby="principal-title"
        className="bg-ivory py-24 text-ink md:py-32"
      >
        <div className="shell">
          <div data-reveal>
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
              <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
              01 — Liderança principal
            </p>
            <h2
              id="principal-title"
              className="mt-5 max-w-[14ch] font-display text-[clamp(2.6rem,4.8vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink"
            >
              Quem caminha à frente.
            </h2>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {principais.map((lider) => (
              <RetratoPrincipal key={lider.nome} lider={lider} />
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="servico-title"
        className="bg-sand py-24 text-ink md:py-32"
      >
        <div className="shell">
          <div data-reveal>
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
              <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
              02 — Quem serve com a gente
            </p>
            <h2
              id="servico-title"
              className="mt-5 max-w-[14ch] font-display text-[clamp(2.6rem,4.8vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink"
            >
              As mãos que fazem a casa.
            </h2>
          </div>

          <div className="mt-12">
            {GRUPOS.map((grupo) => {
              const membros = LIDERES.filter((lider) => lider.grupo === grupo);
              if (membros.length === 0) return null;

              return (
                <div
                  key={grupo}
                  className="border-t border-ink/10 py-8 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-normal tracking-[-0.02em] text-ink md:text-3xl">
                      {grupo}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-bronze">
                      {membros.length}{" "}
                      {membros.length === 1 ? "pessoa" : "pessoas"}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
                    {membros.map((lider) => (
                      <RetratoDiretorio key={lider.nome} lider={lider} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-ivory md:py-32">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light">
              <span className="h-px w-6 bg-brass" aria-hidden="true" />
              Unidos em propósito
            </p>
            <blockquote className="mt-7">
              <p className="font-display text-[clamp(2rem,3.6vw,3.6rem)] font-normal leading-[1.12] tracking-[-0.035em] text-ivory">
                “E ele mesmo deu uns para apóstolos, e outros para profetas, e
                outros para evangelistas, e outros para pastores e doutores,
                querendo o aperfeiçoamento dos santos, para a obra do ministério,
                para edificação do corpo de Cristo.”
              </p>
              <footer className="mt-6 text-[10px] uppercase tracking-[0.18em] text-brass-light">
                Efésios 4:11-12
              </footer>
            </blockquote>

            <Link
              href="/nossa-historia"
              className="hover-arrow mt-10 inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:text-brass-light"
            >
              Conheça a nossa história
              <span aria-hidden="true" className="hover-arrow-target">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
