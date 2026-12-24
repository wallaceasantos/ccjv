import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { Prisma, PublicacaoStatus, PublicacaoTipo } from "@prisma/client";
import { prisma } from "@/lib/db";
import { lerSessao, naoAutorizado, type Sessao } from "@/lib/auth";
import { checarRateLimit, ipCliente } from "@/lib/rate-limit";
import { serializarPublicacao } from "@/lib/publicacoes";
import { registrarAuditoria } from "@/lib/audit";
import { limparUrl } from "@/lib/validacao";
import { bloqueioCsrf } from "@/lib/csrf";
import { removerDoCloudinary } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

const VISTA_TTL_MS = 60 * 60 * 1000;
const vistasRecentes = new Map<string, number>();

function deveContarVisualizacao(chave: string): boolean {
  const agora = Date.now();

  if (vistasRecentes.size > 5000) {
    for (const [k, expira] of vistasRecentes) {
      if (agora - expira >= VISTA_TTL_MS) vistasRecentes.delete(k);
    }
  }

  const anterior = vistasRecentes.get(chave);
  if (anterior !== undefined && agora - anterior < VISTA_TTL_MS) return false;

  vistasRecentes.set(chave, agora);
  return true;
}

const TIPOS: PublicacaoTipo[] = ["mensagem", "estudo", "artigo"];

const CAMPOS_LISTA = {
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

function gerarSlug(texto: string): string {
  const slug = texto
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "publicacao";
}

async function garantirSlugUnico(slugBase: string, idExcluir?: number): Promise<string> {
  let slug = slugBase;
  let sufixo = 2;

  for (;;) {
    const existente = await prisma.publicacao.findFirst({
      where: idExcluir ? { slug, id: { not: idExcluir } } : { slug },
      select: { id: true },
    });

    if (!existente) return slug;

    slug = `${slugBase}-${sufixo++}`;
  }
}

function limitar(valor: unknown, max: number): string {
  return String(valor ?? "").trim().slice(0, max);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const id = searchParams.get("id");
  const querAdmin = searchParams.get("admin") === "1";
  const sessao = slug ? null : await lerSessao();

  try {
    if (slug) {
      const publicacao = await prisma.publicacao.findFirst({
        where: { slug, status: "publicado" },
        include: {
          anexos: { orderBy: [{ ordem: "asc" }, { id: "asc" }] },
        },
      });

      if (!publicacao) {
        return NextResponse.json(
          { erro: "Publicação não encontrada." },
          { status: 404 },
        );
      }

      let incrementou = false;
      const chaveVista = `${ipCliente(request)}:${publicacao.id}`;

      if (deveContarVisualizacao(chaveVista)) {
        try {
          await prisma.publicacao.update({
            where: { id: publicacao.id },
            data: { visualizacoes: { increment: 1 } },
          });
          incrementou = true;
        } catch (error) {
          console.error("Falha ao incrementar visualizações:", error);
        }
      }

      return NextResponse.json(
        serializarPublicacao({
          ...publicacao,
          visualizacoes: publicacao.visualizacoes + (incrementou ? 1 : 0),
        }),
      );
    }

    if (id) {
      if (!sessao) return naoAutorizado();

      const numeroId = Number(id);
      if (!Number.isInteger(numeroId) || numeroId <= 0) {
        return NextResponse.json({ erro: "ID inválido." }, { status: 400 });
      }

      const publicacao = await prisma.publicacao.findUnique({
        where: { id: numeroId },
        include: {
          anexos: { orderBy: [{ ordem: "asc" }, { id: "asc" }] },
        },
      });

      if (!publicacao) {
        return NextResponse.json(
          { erro: "Publicação não encontrada." },
          { status: 404 },
        );
      }

      return NextResponse.json(serializarPublicacao(publicacao));
    }

    if (querAdmin && !sessao) return naoAutorizado();
    const admin = querAdmin;
    const tipo = searchParams.get("tipo");
    const categoria = searchParams.get("categoria");
    const busca = (searchParams.get("busca") ?? "").trim().slice(0, 100);

    const where: Prisma.PublicacaoWhereInput = {};

    if (!admin) where.status = "publicado";
    if (tipo && TIPOS.includes(tipo as PublicacaoTipo)) {
      where.tipo = tipo as PublicacaoTipo;
    }
    if (categoria?.trim()) where.categoria = categoria.trim();
    if (busca) {
      where.OR = [
        { titulo: { contains: busca, mode: "insensitive" } },
        { resumo: { contains: busca, mode: "insensitive" } },
      ];
    }

    const lista = await prisma.publicacao.findMany({
      where,
      select: CAMPOS_LISTA,
      orderBy: [{ destaque: "desc" }, { dataPublicacao: "desc" }, { id: "desc" }],
      take: 200,
    });

    return NextResponse.json(lista.map(serializarPublicacao));
  } catch (error) {
    console.error("Erro ao listar publicações:", error);
    return NextResponse.json({ erro: "Erro ao buscar publicações." }, { status: 500 });
  }
}

interface DadosPublicacao {
  titulo: string;
  tipo: PublicacaoTipo;
  categoria: string;
  autor: string;
  resumo: string;
  conteudo: string;
  imagemCapa: string;
  videoUrl: string;
  destaque: boolean;
  status: PublicacaoStatus;
  dataPublicacao?: Date;
}

const CONTEUDO_MAX = 50000;

type ResultadoNormalizacao = { dados: DadosPublicacao } | { erro: string };

function normalizarDados(dados: Record<string, unknown>): ResultadoNormalizacao {
  const titulo = limitar(dados.titulo, 255);
  const conteudo = String(dados.conteudo ?? "").trim();

  if (!titulo || !conteudo) {
    return { erro: "Título e conteúdo são obrigatórios." };
  }

  if (conteudo.length > CONTEUDO_MAX) {
    return {
      erro: `Conteúdo muito longo (máximo de ${CONTEUDO_MAX.toLocaleString("pt-BR")} caracteres).`,
    };
  }

  const imagemBruta = limitar(dados.imagem_capa, 500);
  const imagemCapa = imagemBruta
    ? limparUrl(imagemBruta, { permitirRelativa: true })
    : "";
  if (imagemBruta && !imagemCapa) {
    return {
      erro: "URL da imagem de capa inválida. Use https:// ou um caminho iniciado por /.",
    };
  }

  const videoBruto = limitar(dados.video_url, 500);
  const videoUrl = videoBruto ? limparUrl(videoBruto, { apenasYoutube: true }) : "";
  if (videoBruto && !videoUrl) {
    return {
      erro: "URL do vídeo inválida. Use um link do YouTube (https://).",
    };
  }

  const tipoBruto = String(dados.tipo ?? "artigo") as PublicacaoTipo;
  const dataInformada = dados.data_publicacao ? new Date(String(dados.data_publicacao)) : null;

  return {
    dados: {
      titulo,
      tipo: TIPOS.includes(tipoBruto) ? tipoBruto : "artigo",
      categoria: limitar(dados.categoria, 100),
      autor: limitar(dados.autor, 100),
      resumo: limitar(dados.resumo, 500),
      conteudo,
      imagemCapa,
      videoUrl,
      destaque: Boolean(dados.destaque),
      status: String(dados.status) === "publicado" ? "publicado" : "rascunho",
      // Ausente/inválida fica undefined: no POST assume "agora"; no PUT preserva.
      dataPublicacao:
        dataInformada && !Number.isNaN(dataInformada.getTime()) ? dataInformada : undefined,
    },
  };
}

async function criarPublicacaoComSlugUnico(dados: DadosPublicacao, slugBase: string) {
  for (let tentativa = 0; ; tentativa++) {
    const slug = await garantirSlugUnico(slugBase);

    try {
      return await prisma.publicacao.create({
        data: {
          ...dados,
          dataPublicacao: dados.dataPublicacao ?? new Date(),
          slug,
        },
      });
    } catch (error) {
      // Outra requisição criou o mesmo slug entre a consulta e o insert.
      const conflito =
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002";

      if (!conflito || tentativa >= 4) throw error;
    }
  }
}

type ResultadoAdmin = { sessao: Sessao } | { resposta: Response };

async function exigirAdminComRateLimit(): Promise<ResultadoAdmin> {
  const sessao = await lerSessao();
  if (!sessao) return { resposta: naoAutorizado() };

  if (!(await checarRateLimit(`publicacoes_admin_${sessao.id}`, 60, 60))) {
    return {
      resposta: NextResponse.json(
        { erro: "Muitas ações administrativas. Tente novamente em instantes." },
        { status: 429 },
      ),
    };
  }

  return { sessao };
}

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const admin = await exigirAdminComRateLimit();
  if ("resposta" in admin) return admin.resposta;
  const { sessao } = admin;

  let dados: Record<string, unknown>;

  try {
    const corpo = await request.json();
    if (!corpo || typeof corpo !== "object") throw new Error("inválido");
    dados = corpo as Record<string, unknown>;
  } catch {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  const resultado = normalizarDados(dados);
  if ("erro" in resultado) {
    return NextResponse.json({ erro: resultado.erro }, { status: 400 });
  }
  const normalizado = resultado.dados;

  try {
    const criada = await criarPublicacaoComSlugUnico(
      normalizado,
      gerarSlug(normalizado.titulo),
    );

    revalidateTag("publicacoes");

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "publicacao_criar",
      detalhes: `Publicação #${criada.id} (${criada.slug}) criada.`,
      ip: ipCliente(request),
    });

    return NextResponse.json(
      {
        sucesso: true,
        mensagem: "Publicação criada.",
        id: criada.id,
        slug: criada.slug,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro ao criar publicação:", error);
    return NextResponse.json({ erro: "Erro ao criar publicação." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const admin = await exigirAdminComRateLimit();
  if ("resposta" in admin) return admin.resposta;
  const { sessao } = admin;

  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ erro: "ID inválido." }, { status: 400 });
  }

  let dados: Record<string, unknown>;

  try {
    const corpo = await request.json();
    if (!corpo || typeof corpo !== "object") throw new Error("inválido");
    dados = corpo as Record<string, unknown>;
  } catch {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  const resultado = normalizarDados(dados);
  if ("erro" in resultado) {
    return NextResponse.json({ erro: resultado.erro }, { status: 400 });
  }
  const normalizado = resultado.dados;

  try {
    await prisma.publicacao.update({
      where: { id },
      // O slug é preservado para não quebrar links já publicados.
      data: { ...normalizado },
    });

    revalidateTag("publicacoes");

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "publicacao_atualizar",
      detalhes: `Publicação #${id} atualizada.`,
      ip: ipCliente(request),
    });

    return NextResponse.json({ sucesso: true, mensagem: "Publicação atualizada." });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ erro: "Publicação não encontrada." }, { status: 404 });
    }

    console.error("Erro ao atualizar publicação:", error);
    return NextResponse.json({ erro: "Erro ao atualizar publicação." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const admin = await exigirAdminComRateLimit();
  if ("resposta" in admin) return admin.resposta;
  const { sessao } = admin;

  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ erro: "ID inválido." }, { status: 400 });
  }

  try {
    const anexos = await prisma.anexo.findMany({
      where: { publicacaoId: id },
      select: { publicId: true, tipo: true },
    });

    await prisma.publicacao.delete({ where: { id } });

    await Promise.allSettled(
      anexos.map((anexo) => removerDoCloudinary(anexo.publicId, anexo.tipo)),
    );

    revalidateTag("publicacoes");

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "publicacao_excluir",
      detalhes: `Publicação #${id} removida.`,
      ip: ipCliente(request),
    });

    return NextResponse.json({ sucesso: true, mensagem: "Publicação removida." });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ erro: "Publicação não encontrada." }, { status: 404 });
    }

    console.error("Erro ao remover publicação:", error);
    return NextResponse.json({ erro: "Erro ao remover publicação." }, { status: 500 });
  }
}
