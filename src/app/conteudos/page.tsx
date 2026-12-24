import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { prisma } from "@/lib/db";
import { serializarPublicacao } from "@/lib/publicacoes";
import type { Publicacao } from "@/services/publicacoes.service";
import PageIntro from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CAMPOS_CONTEUDO,
  CONTEUDOS_POR_PAGINA,
  hrefConteudos,
  montarWhereConteudos,
  normalizarFiltrosConteudos,
} from "@/lib/conteudos";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mensagens & Estudos",
  description: "Pregações, estudos bíblicos e artigos para alimentar a sua fé.",
  alternates: { canonical: "/conteudos" },
};

const TIPOS = [
  { valor: "todos", label: "Todos" },
  { valor: "mensagem", label: "Mensagens" },
  { valor: "estudo", label: "Estudos" },
  { valor: "artigo", label: "Artigos" },
] as const;

const TIPO_LABEL: Record<string, string> = {
  mensagem: "Mensagem",
  estudo: "Estudo",
  artigo: "Artigo",
};

type Props = {
  searchParams: Promise<{
    tipo?: string;
    busca?: string;
    categoria?: string;
    pagina?: string;
  }>;
};

function dataFormatada(iso: string) {
  if (!iso) return "";
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return "";
  return data
    .toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .replace(/\./g, "")
    .replace(/\s+de\s+/gi, " ");
}

function CapaFallback({
  tipo,
  grande = false,
}: {
  tipo: string;
  grande?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col justify-between",
        grande ? "bg-ink p-8 text-ivory md:p-10" : "bg-sand p-5 text-ink",
      )}
    >
      <span
        className={cn(
          "text-[9px] font-medium uppercase tracking-[0.2em]",
          grande ? "text-brass-light" : "text-bronze",
        )}
      >
        Conteúdos
      </span>
      <span
        className={cn(
          "font-display font-normal leading-none tracking-[-0.04em]",
          grande
            ? "text-[clamp(3rem,6vw,6rem)] text-ivory/90"
            : "text-4xl text-ink/70",
        )}
      >
        {TIPO_LABEL[tipo] ?? tipo}
      </span>
    </div>
  );
}

export default async function Conteudos({ searchParams }: Props) {
  const { tipo, busca, categoria, pagina } = await searchParams;
  const filtros = normalizarFiltrosConteudos({
    tipo,
    busca,
    categoria,
    pagina,
  });

  const tipoValido = filtros.tipo;
  const buscaLimpa = filtros.busca;
  const categoriaLimpa = filtros.categoria;

  const where = montarWhereConteudos(filtros);

  let itens: Publicacao[] = [];
  let total = 0;
  let totalPaginas = 1;
  let paginaAtual = 1;
  let categorias: string[] = [];
  let erro = false;

  try {
    total = await prisma.publicacao.count({ where });
    totalPaginas = Math.max(1, Math.ceil(total / CONTEUDOS_POR_PAGINA));
    paginaAtual = Math.min(filtros.pagina, totalPaginas);

    const [registros, grupos] = await Promise.all([
      prisma.publicacao.findMany({
        where,
        select: CAMPOS_CONTEUDO,
        orderBy: [
          { destaque: "desc" },
          { dataPublicacao: "desc" },
          { id: "desc" },
        ],
        skip: (paginaAtual - 1) * CONTEUDOS_POR_PAGINA,
        take: CONTEUDOS_POR_PAGINA,
      }),
      prisma.publicacao.groupBy({
        by: ["categoria"],
        where: { status: "publicado", categoria: { not: null } },
        _count: { _all: true },
        orderBy: { categoria: "asc" },
      }),
    ]);

    itens = registros.map(serializarPublicacao);
    categorias = grupos
      .map((grupo) => (grupo.categoria ?? "").trim())
      .filter(Boolean)
      .slice(0, 12);
  } catch (error) {
    console.error("Erro ao carregar conteúdos:", error);
    erro = true;
  }

  const primeiro = paginaAtual === 1 ? itens[0] : undefined;
  const demais = paginaAtual === 1 ? itens.slice(1) : itens;
  const temFiltro = Boolean(tipoValido || buscaLimpa || categoriaLimpa);

  return (
    <>
      <PageIntro
        tone="ivory"
        eyebrow="Conteúdos — Palavra"
        title={
          <>
            Palavra para o <em>caminho.</em>
          </>
        }
        description="Pregações, estudos bíblicos e artigos para alimentar a sua fé."
        aside={
          <blockquote className="border-l-2 border-bronze/60 pl-6">
            <p className="font-display text-[clamp(1.9rem,3vw,2.9rem)] font-normal leading-[1.15] tracking-[-0.03em] text-ink">
              “Lâmpada para os meus pés é a tua palavra e, luz para os meus
              caminhos.”
            </p>
            <footer className="mt-4 text-[10px] uppercase tracking-[0.18em] text-bronze">
              Salmos 119:105
            </footer>
          </blockquote>
        }
      />

      <section className="bg-ivory pb-24 pt-10 text-ink md:pb-32 md:pt-14">
        <div className="shell">
          <div className="flex flex-col gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <nav aria-label="Filtrar por tipo" className="flex flex-wrap gap-x-7 gap-y-3">
              {TIPOS.map((t) => {
                const ativo = t.valor === (tipoValido ?? "todos");
                return (
                  <Link
                    key={t.valor}
                    href={hrefConteudos({
                      tipo: t.valor,
                      busca: buscaLimpa,
                      categoria: categoriaLimpa,
                    })}
                    aria-current={ativo ? "page" : undefined}
                    className={cn(
                      "border-b-2 pb-1 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors",
                      ativo
                        ? "border-ink text-ink"
                        : "border-transparent text-ink/45 hover:text-ink",
                    )}
                  >
                    {t.label}
                  </Link>
                );
              })}
            </nav>

            <form
              action="/conteudos"
              method="get"
              role="search"
              className="flex w-full items-center gap-3 sm:w-auto"
            >
              {tipoValido && (
                <input type="hidden" name="tipo" value={tipoValido} />
              )}
              {categoriaLimpa && (
                <input
                  type="hidden"
                  name="categoria"
                  value={categoriaLimpa}
                />
              )}
              <label htmlFor="busca-conteudos" className="sr-only">
                Buscar conteúdo
              </label>
              <div className="relative min-w-0 flex-1 sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
                  aria-hidden="true"
                />
                <input
                  id="busca-conteudos"
                  type="search"
                  name="busca"
                  defaultValue={buscaLimpa}
                  placeholder="Buscar conteúdo..."
                  className="h-11 w-full rounded-full border border-ink/15 bg-card pl-9 pr-4 text-base text-ink placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring md:text-sm"
                />
              </div>
              <Button
                type="submit"
                variant="ink"
                size="sm"
                className="h-11 shrink-0 rounded-full px-5 text-[10px] uppercase tracking-[0.14em]"
              >
                Buscar
              </Button>
            </form>
          </div>

          {categorias.length > 0 && (
            <nav
              aria-label="Filtrar por categoria"
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-ink/10 pb-5"
            >
              <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-bronze">
                Categoria
              </span>
              <Link
                href={hrefConteudos({ tipo: tipoValido, busca: buscaLimpa })}
                aria-current={!categoriaLimpa ? "page" : undefined}
                className={cn(
                  "border-b-2 pb-0.5 text-[10px] uppercase tracking-[0.14em] transition-colors",
                  !categoriaLimpa
                    ? "border-ink text-ink"
                    : "border-transparent text-ink/45 hover:text-ink",
                )}
              >
                Todas
              </Link>
              {categorias.map((cat) => {
                const ativa =
                  categoriaLimpa.toLowerCase() === cat.toLowerCase();
                return (
                  <Link
                    key={cat}
                    href={hrefConteudos({
                      tipo: tipoValido,
                      busca: buscaLimpa,
                      categoria: cat,
                    })}
                    aria-current={ativa ? "page" : undefined}
                    className={cn(
                      "border-b-2 pb-0.5 text-[10px] uppercase tracking-[0.14em] transition-colors",
                      ativa
                        ? "border-ink text-ink"
                        : "border-transparent text-ink/45 hover:text-ink",
                    )}
                  >
                    {cat}
                  </Link>
                );
              })}
            </nav>
          )}

          {erro ? (
            <div className="py-20">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                Erro ao carregar
              </p>
              <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,4vw,3.8rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                Não foi possível carregar os conteúdos agora.
              </h2>
              <p className="mt-6 max-w-[48ch] text-[15.5px] leading-[1.75] text-muted-foreground">
                Tente novamente em instantes.
              </p>
              <Link
                href={hrefConteudos({
                  tipo: tipoValido,
                  busca: buscaLimpa,
                  categoria: categoriaLimpa,
                  pagina: paginaAtual,
                })}
                className="hover-arrow mt-8 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
              >
                Tentar novamente
                <span aria-hidden="true" className="hover-arrow-target">
                  ↗
                </span>
              </Link>
            </div>
          ) : itens.length > 0 ? (
            <>
              <p className="mt-6 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {total} {total === 1 ? "conteúdo" : "conteúdos"}
                {buscaLimpa ? ` · busca: “${buscaLimpa}”` : ""}
                {categoriaLimpa ? ` · categoria: ${categoriaLimpa}` : ""}
              </p>

              {primeiro && (
                <article className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-16">
                  <Link
                    href={`/conteudo/${primeiro.slug}`}
                    className="hover-zoom lg:col-span-7"
                    aria-label={`Ler ${primeiro.titulo}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-sand">
                      {primeiro.imagem_capa ? (
                        <Image
                          src={primeiro.imagem_capa}
                          alt={primeiro.titulo}
                          fill
                          unoptimized={/^https?:\/\//i.test(primeiro.imagem_capa)}
                          sizes="(min-width: 1024px) 60vw, 100vw"
                          className="hover-zoom-target object-cover object-center"
                        />
                      ) : (
                        <CapaFallback tipo={primeiro.tipo} grande />
                      )}
                    </div>
                  </Link>

                  <div className="flex flex-col justify-center lg:col-span-5">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium uppercase tracking-[0.18em] text-bronze">
                      <span>{primeiro.destaque ? "Em destaque" : "Mais recente"}</span>
                      <span aria-hidden="true">·</span>
                      <span>{TIPO_LABEL[primeiro.tipo] ?? primeiro.tipo}</span>
                      {primeiro.categoria && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-ink/45">{primeiro.categoria}</span>
                        </>
                      )}
                    </p>

                    <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(2.4rem,4vw,3.8rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                      <Link
                        href={`/conteudo/${primeiro.slug}`}
                        className="transition-colors hover:text-river"
                      >
                        {primeiro.titulo}
                      </Link>
                    </h2>

                    {primeiro.resumo && (
                      <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.75] text-muted-foreground">
                        {primeiro.resumo}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      <span>{primeiro.autor || "CCJV"}</span>
                      {primeiro.data_publicacao && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{dataFormatada(primeiro.data_publicacao)}</span>
                        </>
                      )}
                    </div>

                    <Link
                      href={`/conteudo/${primeiro.slug}`}
                      className="hover-arrow mt-6 inline-flex w-fit items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                    >
                      Ler conteúdo
                      <span aria-hidden="true" className="hover-arrow-target">
                        ↗
                      </span>
                    </Link>
                  </div>
                </article>
              )}

              {demais.length > 0 && (
                <div className="mt-20 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                  {demais.map((item) => (
                    <article key={item.id}>
                      <Link
                        href={`/conteudo/${item.slug}`}
                        className="hover-zoom block"
                        aria-label={`Ler ${item.titulo}`}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
                          {item.imagem_capa ? (
                            <Image
                              src={item.imagem_capa}
                              alt={item.titulo}
                              fill
                              unoptimized={/^https?:\/\//i.test(item.imagem_capa)}
                              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                              className="hover-zoom-target object-cover object-center"
                            />
                          ) : (
                            <CapaFallback tipo={item.tipo} />
                          )}
                        </div>
                      </Link>

                      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.16em]">
                        <span className="font-medium text-bronze">
                          {TIPO_LABEL[item.tipo] ?? item.tipo}
                        </span>
                        {item.categoria && (
                          <>
                            <span className="text-ink/20" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-muted-foreground">
                              {item.categoria}
                            </span>
                          </>
                        )}
                        {item.data_publicacao && (
                          <>
                            <span className="text-ink/20" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-muted-foreground">
                              {dataFormatada(item.data_publicacao)}
                            </span>
                          </>
                        )}
                      </div>

                      <h2 className="mt-2.5 font-display text-2xl font-normal leading-tight tracking-[-0.025em] text-ink">
                        <Link
                          href={`/conteudo/${item.slug}`}
                          className="transition-colors hover:text-river"
                        >
                          {item.titulo}
                        </Link>
                      </h2>

                      {item.resumo && (
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {item.resumo}
                        </p>
                      )}

                      <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {item.autor || "CCJV"}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="grid gap-12 py-20 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div className="lg:col-span-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                  {temFiltro ? "Nenhum resultado" : "Biblioteca em formação"}
                </p>
                <h2 className="mt-5 max-w-[15ch] font-display text-[clamp(2.4rem,4vw,3.8rem)] font-normal leading-[0.98] tracking-[-0.038em] text-ink">
                  {temFiltro
                    ? "Nada encontrado para essa busca."
                    : "A biblioteca está sendo preparada."}
                </h2>
                <p className="mt-6 max-w-[48ch] text-[15.5px] leading-[1.75] text-muted-foreground">
                  {temFiltro
                    ? "Tente outro termo ou remova os filtros para ver todos os conteúdos disponíveis."
                    : "Em breve, as mensagens, estudos e artigos desta casa estarão disponíveis aqui. Enquanto isso, você pode acompanhar as transmissões ao vivo."}
                </p>

                <div className="mt-8">
                  {temFiltro ? (
                    <Link
                      href="/conteudos"
                      className="hover-arrow inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                    >
                      Limpar filtros
                      <span aria-hidden="true" className="hover-arrow-target">
                        ↗
                      </span>
                    </Link>
                  ) : (
                    <Link
                      href="/ao-vivo"
                      className="hover-arrow inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                    >
                      Assistir às transmissões
                      <span aria-hidden="true" className="hover-arrow-target">
                        ↗
                      </span>
                    </Link>
                  )}
                </div>
              </div>

              {!temFiltro && (
                <figure className="lg:col-span-5">
                  <div className="rounded-t-full rounded-b-2xl border border-brass/60 p-3 md:p-4">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl bg-sand">
                      <Image
                        src="/images/prayer-group.jpg"
                        alt="Comunidade reunida em oração"
                        fill
                        sizes="(min-width: 1024px) 440px, 88vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-7 flex flex-col gap-1.5 text-[10px] uppercase tracking-[0.15em] text-muted-foreground sm:flex-row sm:justify-between">
                    <span>Enquanto isso</span>
                    <span className="text-bronze">A casa está aberta</span>
                  </figcaption>
                </figure>
              )}
            </div>
          )}

          {!erro && totalPaginas > 1 && (
            <nav
              aria-label="Paginação de conteúdos"
              className="mt-16 flex items-center justify-between gap-4 border-t border-ink/10 pt-8"
            >
              {paginaAtual > 1 ? (
                <Link
                  href={hrefConteudos({
                    tipo: tipoValido,
                    busca: buscaLimpa,
                    categoria: categoriaLimpa,
                    pagina: paginaAtual - 1,
                  })}
                  className="hover-arrow inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                >
                  <span aria-hidden="true" className="hover-arrow-target">
                    ←
                  </span>
                  Anterior
                </Link>
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-2 pb-1 text-[11px] uppercase tracking-[0.12em] text-ink/25"
                >
                  ← Anterior
                </span>
              )}

              <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Página {paginaAtual} de {totalPaginas}
              </span>

              {paginaAtual < totalPaginas ? (
                <Link
                  href={hrefConteudos({
                    tipo: tipoValido,
                    busca: buscaLimpa,
                    categoria: categoriaLimpa,
                    pagina: paginaAtual + 1,
                  })}
                  className="hover-arrow inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                >
                  Próxima
                  <span aria-hidden="true" className="hover-arrow-target">
                    →
                  </span>
                </Link>
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-2 pb-1 text-[11px] uppercase tracking-[0.12em] text-ink/25"
                >
                  Próxima →
                </span>
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
