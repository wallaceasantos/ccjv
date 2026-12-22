import Image from "next/image";
import Link from "next/link";
import type { Publicacao } from "@/services/publicacoes.service";

const TIPO_LABEL: Record<string, string> = {
  mensagem: "Mensagem",
  estudo: "Estudo",
  artigo: "Artigo",
};

function dataFormatada(iso: string) {
  if (!iso) return "";
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return "";
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function Meta({ item }: { item: Publicacao }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.16em] text-bronze">
      <span>{TIPO_LABEL[item.tipo] ?? "Conteúdo"}</span>
      {item.data_publicacao && (
        <>
          <span aria-hidden="true">·</span>
          <span>{dataFormatada(item.data_publicacao)}</span>
        </>
      )}
    </p>
  );
}

export default function LatestContent({
  publicacoes,
}: {
  publicacoes: Publicacao[];
}) {
  const itens = publicacoes.slice(0, 3);
  const destaque = itens.length === 1 ? itens[0] : null;

  return (
    <section
      aria-labelledby="palavra-title"
      className="bg-ivory py-24 text-ink md:py-32"
    >
      <div className="shell">
        <div
          className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          data-reveal
        >
          <div>
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">
              <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
              04 — Palavra
            </p>
            <h2
              id="palavra-title"
              className="mt-5 max-w-[15ch] font-display text-[clamp(2.6rem,4.8vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink"
            >
              Palavra que acompanha a semana.
            </h2>
          </div>

          <Link
            href="/conteudos"
            className="hover-arrow inline-flex w-fit items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
          >
            Ver todos os conteúdos
            <span aria-hidden="true" className="hover-arrow-target">
              ↗
            </span>
          </Link>
        </div>

        {itens.length === 0 ? (
          <div className="mt-12 grid gap-10 border-t border-ink/10 pt-10 lg:grid-cols-12 lg:gap-16">
            <blockquote className="lg:col-span-7">
              <p className="max-w-[24ch] font-display text-[clamp(2rem,3.5vw,3.6rem)] font-normal leading-[1.05] tracking-[-0.035em] text-ink">
                “Lâmpada para os meus pés é a tua palavra e luz para o meu
                caminho.”
              </p>
              <footer className="mt-5 text-[10px] uppercase tracking-[0.18em] text-bronze">
                Salmos 119:105
              </footer>
            </blockquote>

            <div className="flex flex-col justify-end lg:col-span-5">
              <p className="max-w-[38ch] text-sm leading-relaxed text-muted-foreground">
                Mensagens, estudos e artigos da comunidade estão chegando aqui.
                Enquanto isso, explore o acervo.
              </p>
              <Link
                href="/conteudos"
                className="hover-arrow mt-6 inline-flex w-fit items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-river transition-colors hover:text-ink"
              >
                Explorar conteúdos
                <span aria-hidden="true" className="hover-arrow-target">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        ) : destaque ? (
          <div className="mt-12">
            <Link
              href={`/conteudo/${destaque.slug}`}
              className="hover-zoom hover-arrow group grid items-center gap-8 lg:grid-cols-12 lg:gap-16"
            >
              <div className="lg:col-span-6">
                {destaque.imagem_capa ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                    <Image
                      src={destaque.imagem_capa}
                      alt={destaque.titulo}
                      fill
                      unoptimized={/^https?:\/\//i.test(destaque.imagem_capa)}
                      sizes="(min-width: 1024px) 620px, 100vw"
                      className="hover-zoom-target object-cover object-center"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-sand">
                    <span className="font-display text-5xl font-normal text-ink/25">
                      CCJV
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6">
                <Meta item={destaque} />
                <h3 className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,3.8vw,3.6rem)] font-normal leading-[1.02] tracking-[-0.035em] text-ink transition-colors group-hover:text-river">
                  {destaque.titulo}
                </h3>
                {destaque.resumo && (
                  <p className="mt-5 max-w-[48ch] text-[15px] leading-relaxed text-muted-foreground">
                    {destaque.resumo}
                  </p>
                )}
                <span className="mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors group-hover:border-ink">
                  Ler conteúdo
                  <span aria-hidden="true" className="hover-arrow-target">
                    ↗
                  </span>
                </span>
              </div>
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {itens.map((item) => (
              <Link
                key={item.id}
                href={`/conteudo/${item.slug}`}
                className="hover-zoom group block"
              >
                {item.imagem_capa ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                    <Image
                      src={item.imagem_capa}
                      alt={item.titulo}
                      fill
                      unoptimized={/^https?:\/\//i.test(item.imagem_capa)}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="hover-zoom-target object-cover object-center"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-sand">
                    <span className="font-display text-4xl font-normal text-ink/25">
                      CCJV
                    </span>
                  </div>
                )}

                <div className="mt-5">
                  <Meta item={item} />
                </div>
                <h3 className="mt-2 font-display text-2xl font-normal leading-[1.15] tracking-[-0.025em] text-ink transition-colors group-hover:text-river">
                  {item.titulo}
                </h3>
                {item.resumo && (
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {item.resumo}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
