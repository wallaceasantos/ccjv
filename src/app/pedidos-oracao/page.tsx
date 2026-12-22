import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/layout/PageIntro";
import PedidoFormLazy from "@/components/pedidos/form-lazy";

export const metadata: Metadata = {
  title: "Pedidos de Oração",
  description:
    "Envie seu pedido de oração para a equipe de intercessão da Comunidade Cristã Jesus é a Vitória.",
  alternates: { canonical: "/pedidos-oracao" },
};

const PASSOS = [
  {
    numero: "01",
    titulo: "Você compartilha",
    descricao: "Conte o que está no seu coração, com liberdade.",
  },
  {
    numero: "02",
    titulo: "Nossa equipe recebe",
    descricao: "Os pedidos chegam à equipe de intercessão da igreja.",
  },
  {
    numero: "03",
    titulo: "Oramos por você",
    descricao: "Cada pedido é levado em oração diante de Deus.",
  },
];

export default function PedidosOracao() {
  return (
    <>
      <PageIntro
        tone="ink"
        eyebrow="Pedidos — Oração"
        title={
          <>
            Envie o seu <em>clamor.</em>
          </>
        }
        description="Nossa equipe de intercessão ora por cada pedido. Compartilhe o que está no seu coração — estamos aqui para orar com você."
        aside={
          <figure className="relative mx-auto w-full max-w-[440px]">
            <div className="rounded-t-full rounded-b-2xl border border-brass/70 p-3 md:p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl bg-sand">
                <Image
                  src="/images/prayer-group.jpg"
                  alt="Pessoas reunidas em oração"
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, (min-width: 640px) 70vw, 88vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
            <figcaption className="mt-7 flex flex-col gap-1.5 text-[10px] uppercase tracking-[0.15em] text-ivory/50 sm:flex-row sm:justify-between">
              <span>Oração</span>
              <span className="text-brass-light">Intercessão</span>
            </figcaption>
          </figure>
        }
      />

      <section className="bg-ivory py-24 text-ink md:py-32">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
                  <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
                  Intercessão
                </p>
                <h2 className="mt-5 max-w-[11ch] font-display text-[clamp(2.5rem,4.2vw,3.8rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                  Oramos com você.
                </h2>

                <blockquote className="mt-8 border-l-2 border-bronze/60 pl-5">
                  <p className="font-display text-[clamp(1.5rem,2vw,2rem)] font-normal leading-[1.25] tracking-[-0.02em] text-ink">
                    “Orai uns pelos outros, para que sareis. A oração feita por um
                    justo pode muito em seus efeitos.”
                  </p>
                  <footer className="mt-4 text-[10px] uppercase tracking-[0.18em] text-bronze">
                    Tiago 5:16
                  </footer>
                </blockquote>

                <ol className="mt-9 space-y-5">
                  {PASSOS.map((passo) => (
                    <li key={passo.numero} className="flex gap-4">
                      <span className="font-display text-xl font-normal leading-none text-bronze">
                        {passo.numero}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {passo.titulo}
                        </p>
                        <p className="mt-1 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
                          {passo.descricao}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="mt-8 max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
                  Seus dados são usados para contato e intercessão, conforme a{" "}
                  <Link
                    href="/politica-privacidade"
                    className="text-river underline decoration-river/30 underline-offset-4 transition-colors hover:text-ink"
                  >
                    Política de Privacidade
                  </Link>
                  .
                </p>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <PedidoFormLazy />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
