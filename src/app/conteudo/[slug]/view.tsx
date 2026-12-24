import Link from "next/link";
import Image from "next/image";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Publicacao, PublicacaoTipo } from "@/services/publicacoes.service";
import { config } from "@/lib/config";
import { formatarTamanho, urlImagemAnexo } from "@/lib/anexos";

const TIPO_LABEL: Record<PublicacaoTipo, string> = {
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

function youtubeEmbedUrl(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/,
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function ConteudoDetalheView({ item }: { item: Publicacao }) {
  const embed = youtubeEmbedUrl(item.video_url || "");
  const paragrafos = (item.conteudo || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const anexos = item.anexos ?? [];
  const anexoImagens = anexos.filter((anexo) => anexo.tipo === "imagem");
  const anexoPdfs = anexos.filter((anexo) => anexo.tipo === "pdf");
  const imagemCapa = item.imagem_capa || anexoImagens[0]?.url || "";
  const imagensGaleria = item.imagem_capa
    ? anexoImagens
    : anexoImagens.slice(1);

  const urlCompartilhar = `${config.siteUrl.replace(/\/$/, "")}/conteudo/${item.slug}`;
  const linkWhatsApp = `https://wa.me/?text=${encodeURIComponent(`${item.titulo} — ${urlCompartilhar}`)}`;
  const linkFacebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(urlCompartilhar)}`;
  const temMidia = Boolean(imagemCapa || embed);
  const data = dataFormatada(item.data_publicacao);

  return (
    <>
      <article className="bg-ivory">
        <header
          className={`bg-ink pt-14 text-ivory md:pt-20 ${
            temMidia ? "pb-28 md:pb-36" : "pb-16 md:pb-24"
          }`}
        >
          <div className="shell">
            <Link
              href="/conteudos"
              className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/55 transition-colors hover:text-ivory"
            >
              <span aria-hidden="true">←</span>
              Todos os conteúdos
            </Link>

            <div className="mt-10 max-w-5xl">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium uppercase tracking-[0.18em] text-brass-light">
                <span>{TIPO_LABEL[item.tipo]}</span>
                {item.categoria && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-ivory/50">{item.categoria}</span>
                  </>
                )}
                {item.destaque && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Destaque</span>
                  </>
                )}
              </p>

              <h1 className="mt-5 max-w-[22ch] font-display text-[clamp(2.8rem,5.4vw,5rem)] font-normal leading-[0.98] tracking-[-0.04em] text-ivory">
                {item.titulo}
              </h1>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-ivory/55">
                {data && <time dateTime={item.data_publicacao}>{data}</time>}
                <span>{item.autor || "CCJV"}</span>
                <span>
                  {item.visualizacoes.toLocaleString("pt-BR")} visualizações
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-ivory">
          {temMidia && (
            <div className="shell">
              {imagemCapa ? (
                <div className="relative -mt-16 aspect-[16/9] overflow-hidden rounded-2xl bg-sand md:-mt-24">
                  <Image
                    src={urlImagemAnexo(imagemCapa, 1600)}
                    alt={item.titulo}
                    fill
                    priority
                    unoptimized={/^https?:\/\//i.test(imagemCapa)}
                    sizes="(min-width: 1024px) 1224px, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              ) : (
                embed && (
                  <div className="relative -mt-16 aspect-video overflow-hidden rounded-2xl bg-black md:-mt-24">
                    <iframe
                      src={embed}
                      title={item.titulo}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )
              )}

              {imagemCapa && embed && (
                <div className="mx-auto mt-14 aspect-video max-w-4xl overflow-hidden rounded-2xl bg-black md:mt-20">
                  <iframe
                    src={embed}
                    title={item.titulo}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
          )}

          <div className="shell pb-24 pt-16 md:pb-32 md:pt-24">
            <div className="mx-auto max-w-3xl">
              {item.resumo && (
                <p className="max-w-[50ch] font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-normal italic leading-[1.35] tracking-[-0.02em] text-ink/85">
                  {item.resumo}
                </p>
              )}

              {paragrafos.length > 0 ? (
                <div
                  className={`space-y-6 text-[17px] leading-[1.9] text-ink/80 ${
                    item.resumo
                      ? "mt-10 border-t border-ink/10 pt-8"
                      : ""
                  }`}
                >
                  {paragrafos.map((paragrafo, i) => (
                    <p
                      key={i}
                      className={`whitespace-pre-wrap ${
                        i === 0 && paragrafo.length > 160 ? "dropcap" : ""
                      }`}
                    >
                      {paragrafo}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="mt-10 border-t border-ink/10 pt-8 text-sm text-muted-foreground">
                  Conteúdo em breve.
                </p>
              )}

              {imagensGaleria.length > 0 && (
                <section
                  aria-labelledby="galeria-titulo"
                  className="mt-14 border-t border-ink/10 pt-8"
                >
                  <p
                    id="galeria-titulo"
                    className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze"
                  >
                    Galeria
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {imagensGaleria.map((imagem, indice) => (
                      <a
                        key={imagem.id}
                        href={imagem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand"
                        aria-label={`Abrir imagem ${indice + 1} de ${item.titulo}`}
                      >
                        <Image
                          src={urlImagemAnexo(imagem.url, 1200)}
                          alt={`${item.titulo} — imagem ${indice + 1}`}
                          fill
                          unoptimized
                          sizes="(min-width: 640px) 50vw, 100vw"
                          className="object-cover object-center transition-transform duration-500 hover:scale-105"
                        />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {anexoPdfs.length > 0 && (
                <section
                  aria-labelledby="materiais-titulo"
                  className="mt-12 border-t border-ink/10 pt-8"
                >
                  <p
                    id="materiais-titulo"
                    className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze"
                  >
                    Materiais
                  </p>
                  <ul className="mt-5 space-y-3">
                    {anexoPdfs.map((pdf) => (
                      <li key={pdf.id}>
                        <a
                          href={pdf.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-4 rounded-xl border border-ink/10 bg-card px-4 py-3 text-sm text-ink transition-colors hover:border-ink/30"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <FileText
                              className="h-4 w-4 shrink-0 text-bronze"
                              aria-hidden="true"
                            />
                            <span className="truncate">{pdf.nome_original}</span>
                          </span>
                          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                            {formatarTamanho(pdf.tamanho)} · PDF
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="mt-12 flex flex-col gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
                  Compartilhe
                </span>
                <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                  <a
                    href={linkWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-arrow inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                  >
                    WhatsApp
                    <span aria-hidden="true" className="hover-arrow-target">
                      ↗
                    </span>
                  </a>
                  <a
                    href={linkFacebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-arrow inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                  >
                    Facebook
                    <span aria-hidden="true" className="hover-arrow-target">
                      ↗
                    </span>
                  </a>
                  <Link
                    href="/conteudos"
                    className="hover-arrow inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
                  >
                    Ver todos
                    <span aria-hidden="true" className="hover-arrow-target">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-ink py-20 text-ivory md:py-24">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brass-light">
              <span className="h-px w-6 bg-brass" aria-hidden="true" />
              Continue
            </p>
            <h2 className="mt-6 max-w-[14ch] font-display text-[clamp(2.6rem,4.8vw,4.6rem)] font-normal leading-[0.98] tracking-[-0.04em] text-ivory">
              A palavra continua.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[15.5px] font-light leading-[1.75] text-ivory/70">
              Acompanhe as transmissões ao vivo e veja outras mensagens, estudos
              e artigos publicados pela igreja.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button
                asChild
                variant="brass"
                size="xl"
                className="gap-3 text-[10.5px] font-semibold uppercase tracking-[0.16em]"
              >
                <Link href="/conteudos">
                  Ver todos os conteúdos
                  <span aria-hidden="true" className="text-[14px] leading-none">
                    ↗
                  </span>
                </Link>
              </Button>
              <Link
                href="/ao-vivo"
                className="hover-arrow inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-ivory hover:text-brass-light"
              >
                Acompanhar as transmissões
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
