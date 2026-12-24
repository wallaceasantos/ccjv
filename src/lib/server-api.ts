import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { serializarPublicacao } from "@/lib/publicacoes";

/**
 * Busca uma publicação publicada pelo slug, direto no banco.
 * Cacheada por 5 minutos (ISR) — mesmo intervalo usado no conteúdo.
 */
export const buscarPublicacaoPorSlug = unstable_cache(
  async (slug: string) => {
    const registro = await prisma.publicacao.findFirst({
      where: { slug, status: "publicado" },
      include: {
        anexos: { orderBy: [{ ordem: "asc" }, { id: "asc" }] },
      },
    });

    return registro ? serializarPublicacao(registro) : null;
  },
  ["publicacao-por-slug"],
  { revalidate: 300, tags: ["publicacoes"] },
);

/** Últimas publicações para a home; o cache é invalidado pelo painel. */
export const listarUltimasPublicacoes = unstable_cache(
  async (limite = 3) => {
    const registros = await prisma.publicacao.findMany({
      where: { status: "publicado" },
      orderBy: [{ destaque: "desc" }, { dataPublicacao: "desc" }, { id: "desc" }],
      take: limite,
      select: {
        id: true,
        slug: true,
        tipo: true,
        titulo: true,
        categoria: true,
        autor: true,
        resumo: true,
        imagemCapa: true,
        videoUrl: true,
        destaque: true,
        status: true,
        visualizacoes: true,
        dataPublicacao: true,
      },
    });

    return registros.map(serializarPublicacao);
  },
  ["ultimas-publicacoes"],
  { revalidate: 300, tags: ["publicacoes"] },
);
