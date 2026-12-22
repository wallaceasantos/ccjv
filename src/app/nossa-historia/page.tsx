import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: "Nossa História",
  description:
    "A história da Comunidade Cristã Jesus é a Vitória: uma jornada de fé, oração e acolhimento em Manaus.",
  alternates: { canonical: "/nossa-historia" },
};

function Capitulo({
  numero,
  titulo,
  children,
  tone = "ivory",
}: {
  numero: string;
  titulo: string;
  children: React.ReactNode;
  tone?: "ivory" | "sand";
}) {
  return (
    <article className="grid gap-6 border-t border-ink/10 py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-3">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
          Capítulo {numero}
        </p>
        <span className="mt-3 block h-px w-8 bg-bronze/50" aria-hidden="true" />
      </div>
      <div className="lg:col-span-9">
        <h2 className="font-display text-[clamp(2rem,3.4vw,3.2rem)] font-normal leading-[1.02] tracking-[-0.035em] text-ink">
          {titulo}
        </h2>
        <div
          className={`mt-6 max-w-[65ch] space-y-5 text-[16.5px] leading-[1.8] ${
            tone === "ivory" ? "text-ink/75" : "text-ink/80"
          }`}
        >
          {children}
        </div>
      </div>
    </article>
  );
}

export default function Historia() {
  return (
    <>
      <PageIntro
        tone="ivory"
        eyebrow="A igreja — História"
        title={
          <>
            Uma história de <em>fé.</em>
          </>
        }
        description="Mais de três décadas de oração, acolhimento e serviço — uma história que continua sendo escrita por muitas mãos."
        aside={
          <figure className="relative mx-auto w-full max-w-[440px]">
            <div className="rounded-t-full rounded-b-2xl border border-brass/70 p-3 md:p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl bg-sand">
                <Image
                  src="/images/hero-worship.webp"
                  alt="Comunidade reunida em adoração"
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, (min-width: 640px) 70vw, 88vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
            <figcaption className="mt-7 flex flex-col gap-1.5 text-[10px] uppercase tracking-[0.15em] text-muted-foreground sm:flex-row sm:justify-between">
              <span>Vida em comunidade</span>
              <span className="text-bronze">O que nos sustenta</span>
            </figcaption>
          </figure>
        }
      />

      <section className="bg-ivory pb-24 md:pb-32">
        <div className="shell">
          <Capitulo numero="01" titulo="O início">
            <p className="dropcap">
              Deus, por sua infinita bondade, em uma reunião de oração, usou
              profeticamente os lábios do saudoso Dr. Nelson Secaf para que a
              missionária Ruth Almeida de Oliveira desse legalidade e
              oficializasse a homologação jurídica de criação da Comunidade
              Cristã Jesus é a Vitória.
            </p>
            <p>
              O mesmo, direcionado pelo Espírito Santo, determinou ao seu filho —
              hoje parte desta igreja, o querido pastor Jorge Secaf Neto — que
              cuidasse de toda a parte jurídica para a oficialização legal da
              criação da igreja. Ele prontamente obedeceu à ordem de seu pai que,
              sem nenhum custo, tornou oficialmente a criação desta igreja.
            </p>
          </Capitulo>

          <Capitulo numero="02" titulo="O crescimento da obra">
            <p>
              Hoje, este local tornou-se pequeno para comportar os irmãos. Oramos
              e esperamos no Senhor, pois até aqui Ele nos tem ajudado. E, pela
              graça infinita do Senhor, a situação foi solucionada.
            </p>
            <p>
              Um grande Templo foi construído, todo projetado, agradável,
              climatizado, com grande conforto para todos os membros, congregados
              e visitantes. Mas, enquanto este templo era construído, ainda
              ficamos temporariamente nos reunindo em um salão situado na Av.
              Duque de Caxias, em frente ao Sindicato dos Trabalhadores do
              Amazonas.
            </p>
            <p>
              Hoje, graças ao bondoso Deus, podemos contar com um suntuoso Templo
              de adoração ao Senhor, com salão para cultos, lanchonete, gabinete
              pastoral, secretaria, departamentos e um salão de festas na parte
              superior do templo para eventos.
            </p>
          </Capitulo>
        </div>
      </section>

      <section
        aria-label="Até aqui o Senhor nos tem ajudado"
        className="relative isolate overflow-hidden bg-ink py-24 text-ivory md:py-32"
      >
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/prayer-group.jpg"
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
              Nossa história
            </p>
            <blockquote className="mt-7">
              <p className="font-display text-[clamp(2.4rem,4.8vw,4.8rem)] font-normal leading-[1.02] tracking-[-0.04em] text-ivory">
                “Até aqui o Senhor nos tem <em className="font-light italic text-brass-light">ajudado.</em>”
              </p>
              <footer className="mt-6 text-[10px] uppercase tracking-[0.18em] text-brass-light">
                1 Samuel 7:12
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="shell">
          <Capitulo numero="03" titulo="Nossos fundamentos" tone="sand">
            <p>
              A Comunidade Cristã Jesus é a Vitória tem os seus fundamentos na
              Palavra de Deus.
            </p>

            <blockquote className="my-8 border-l-2 border-bronze/60 pl-5 md:pl-6">
              <p className="font-display text-[clamp(1.8rem,3vw,2.8rem)] font-normal leading-[1.12] tracking-[-0.03em] text-ink">
                “Bem sei que tudo podes, e nenhum dos teus planos pode ser
                frustrado.”
              </p>
              <footer className="mt-4 text-[10px] uppercase tracking-[0.18em] text-bronze">
                Jó 42:2
              </footer>
            </blockquote>

            <p>
              Assim como as promessas feitas a Abraão — “deveras te abençoarei e
              certamente multiplicarei a tua descendência como as estrelas dos
              céus e como a areia na praia do mar” (Gênesis 22:17) — o nosso Deus
              tem multiplicado a sua obra.
            </p>
          </Capitulo>
        </div>
      </section>

      <section className="bg-ivory pb-24 pt-12 md:pb-32 md:pt-16">
        <div className="shell">
          <Capitulo numero="04" titulo="Nossa liderança histórica">
            <p>
              Esta igreja teve como primeiro pastor{" "}
              <strong>Clovis Oliveira da Cunha</strong> e como primeiro dirigente
              o saudoso irmão <strong>Sérgio Melo de Oliveira</strong>.
            </p>

            <Link
              href="/lideranca"
              className="hover-arrow mt-2 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
            >
              Conheça a liderança de hoje
              <span aria-hidden="true" className="hover-arrow-target">
                ↗
              </span>
            </Link>
          </Capitulo>
        </div>
      </section>
    </>
  );
}
