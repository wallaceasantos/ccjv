/**
 * Converte registros do Prisma (camelCase) para o contrato JSON usado pelo
 * frontend (snake_case), mantendo os services existentes intactos.
 */
import type { Publicacao } from "@/services/publicacoes.service";

export interface RegistroPublicacao {
  id: number;
  slug: string;
  tipo: string;
  titulo: string;
  categoria: string | null;
  autor: string | null;
  resumo: string | null;
  conteudo?: string | null;
  imagemCapa: string | null;
  videoUrl: string | null;
  destaque: boolean;
  status: string;
  visualizacoes: number;
  dataPublicacao: Date | null;
}

export function serializarPublicacao(registro: RegistroPublicacao): Publicacao {
  return {
    id: registro.id,
    slug: registro.slug,
    tipo: registro.tipo as Publicacao["tipo"],
    titulo: registro.titulo,
    categoria: registro.categoria ?? "",
    autor: registro.autor ?? "",
    resumo: registro.resumo ?? "",
    ...(registro.conteudo !== undefined
      ? { conteudo: registro.conteudo ?? "" }
      : {}),
    imagem_capa: registro.imagemCapa ?? "",
    video_url: registro.videoUrl ?? "",
    destaque: registro.destaque,
    status: registro.status as Publicacao["status"],
    visualizacoes: registro.visualizacoes,
    data_publicacao: registro.dataPublicacao
      ? registro.dataPublicacao.toISOString()
      : "",
  };
}
