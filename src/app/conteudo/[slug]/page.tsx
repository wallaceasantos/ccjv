import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buscarPublicacaoPorSlug } from "@/lib/server-api";
import ConteudoDetalheView from "./view";

export const revalidate = 300;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await buscarPublicacaoPorSlug(slug);

  if (!item) {
    return { title: "Conteúdo não encontrado" };
  }

  const imagemCompartilhamento =
    item.imagem_capa ||
    item.anexos?.find((anexo) => anexo.tipo === "imagem")?.url ||
    "";

  return {
    title: item.titulo,
    description: item.resumo || undefined,
    alternates: { canonical: `/conteudo/${item.slug}` },
    openGraph: {
      type: "article",
      title: item.titulo,
      description: item.resumo || undefined,
      images: imagemCompartilhamento ? [imagemCompartilhamento] : undefined,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const item = await buscarPublicacaoPorSlug(slug);

  if (!item) notFound();

  return <ConteudoDetalheView item={item} />;
}
