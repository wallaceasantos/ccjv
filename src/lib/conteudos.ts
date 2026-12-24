import type { Prisma, PublicacaoTipo } from "@prisma/client";

export const CONTEUDOS_POR_PAGINA = 9;

export const CONTEUDOS_TIPOS: PublicacaoTipo[] = [
  "mensagem",
  "estudo",
  "artigo",
];

export const CAMPOS_CONTEUDO = {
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
} satisfies Prisma.PublicacaoSelect;

export interface FiltrosConteudosBrutos {
  tipo?: string;
  busca?: string;
  categoria?: string;
  pagina?: string | number;
}

export interface FiltrosConteudos {
  tipo?: PublicacaoTipo;
  busca: string;
  categoria: string;
  pagina: number;
}

const BUSCA_MAX = 100;
const CATEGORIA_MAX = 100;

export function normalizarFiltrosConteudos(
  filtros: FiltrosConteudosBrutos,
): FiltrosConteudos {
  const tipoBruto = String(filtros.tipo ?? "");
  const tipo = CONTEUDOS_TIPOS.includes(tipoBruto as PublicacaoTipo)
    ? (tipoBruto as PublicacaoTipo)
    : undefined;

  const busca = String(filtros.busca ?? "").trim().slice(0, BUSCA_MAX);
  const categoria = String(filtros.categoria ?? "")
    .trim()
    .slice(0, CATEGORIA_MAX);

  const paginaNumero = Number(filtros.pagina);
  const pagina =
    Number.isFinite(paginaNumero) && paginaNumero >= 1
      ? Math.floor(paginaNumero)
      : 1;

  return { tipo, busca, categoria, pagina };
}

export function montarWhereConteudos(
  filtros: FiltrosConteudos,
): Prisma.PublicacaoWhereInput {
  const where: Prisma.PublicacaoWhereInput = { status: "publicado" };

  if (filtros.tipo) where.tipo = filtros.tipo;
  if (filtros.categoria) where.categoria = filtros.categoria;

  if (filtros.busca) {
    where.OR = [
      { titulo: { contains: filtros.busca, mode: "insensitive" } },
      { resumo: { contains: filtros.busca, mode: "insensitive" } },
      { conteudo: { contains: filtros.busca, mode: "insensitive" } },
      { categoria: { contains: filtros.busca, mode: "insensitive" } },
      { autor: { contains: filtros.busca, mode: "insensitive" } },
    ];
  }

  return where;
}

export interface ParamsHrefConteudos {
  tipo?: string;
  busca?: string;
  categoria?: string;
  pagina?: number;
}

export function hrefConteudos(params: ParamsHrefConteudos = {}): string {
  const sp = new URLSearchParams();

  const tipo = (params.tipo ?? "").trim();
  if (CONTEUDOS_TIPOS.includes(tipo as PublicacaoTipo)) sp.set("tipo", tipo);

  const busca = (params.busca ?? "").trim();
  if (busca) sp.set("busca", busca);

  const categoria = (params.categoria ?? "").trim();
  if (categoria) sp.set("categoria", categoria);

  if (params.pagina && params.pagina > 1) {
    sp.set("pagina", String(Math.floor(params.pagina)));
  }

  const qs = sp.toString();
  return qs ? `/conteudos?${qs}` : "/conteudos";
}
