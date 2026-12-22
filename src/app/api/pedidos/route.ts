import { NextResponse, after } from "next/server";
import { Prisma, PedidoCategoria, PedidoStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { lerSessao, naoAutorizado } from "@/lib/auth";
import { checarRateLimit, ipCliente } from "@/lib/rate-limit";
import { registrarAuditoria } from "@/lib/audit";
import { emailValido } from "@/lib/validacao";
import { bloqueioCsrf } from "@/lib/csrf";
import {
  enviarEmail,
  enviarTelegram,
  escapeHtml,
  htmlConfirmacaoPedido,
  htmlPedidoAdmin,
  obterConfiguracao,
} from "@/lib/notificacoes";

export const dynamic = "force-dynamic";

const CATEGORIAS: PedidoCategoria[] = ["pedido", "agradecimento", "testemunho"];
const STATUS: PedidoStatus[] = ["pending", "em_oracao", "answered", "archived"];

function limitar(valor: unknown, max: number): string {
  return String(valor ?? "").trim().slice(0, max);
}

const CAMPOS_PEDIDO = {
  id: true,
  nome: true,
  email: true,
  telefone: true,
  categoria: true,
  tema: true,
  oracao: true,
  status: true,
  lido: true,
  data: true,
} satisfies Prisma.PedidoSelect;

export async function GET(request: Request) {
  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  const { searchParams } = new URL(request.url);

  try {
    const consultaOk = await checarRateLimit(`pedidos_consulta_${sessao.id}`, 120, 60);
    if (!consultaOk) {
      return NextResponse.json(
        { erro: "Muitas consultas. Tente novamente em instantes." },
        { status: 429 },
      );
    }

    // Modo legado: lista completa (usado pela exportação de CSV).
    if (searchParams.get("paginado") !== "1") {
      const exportOk = await checarRateLimit(`pedidos_export_${sessao.id}`, 10, 60);
      if (!exportOk) {
        return NextResponse.json(
          { erro: "Muitas exportações. Tente novamente em instantes." },
          { status: 429 },
        );
      }

      const pedidos = await prisma.pedido.findMany({
        orderBy: { id: "desc" },
        select: CAMPOS_PEDIDO,
      });

      await registrarAuditoria({
        usuario: sessao.usuario,
        acao: "pedidos_exportar",
        detalhes: `${pedidos.length} pedido(s) listado(s) para exportação.`,
        ip: ipCliente(request),
      });

      return NextResponse.json(
        pedidos.map((p) => ({ ...p, status: p.status ?? "pending" })),
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    const paginaSolicitada = Math.max(
      1,
      Math.floor(Number(searchParams.get("pagina")) || 1),
    );
    const porPagina = Math.min(
      50,
      Math.max(1, Math.floor(Number(searchParams.get("porPagina")) || 8)),
    );
    const busca = (searchParams.get("busca") ?? "").trim().slice(0, 100);
    const lido = searchParams.get("lido");

    const where: Prisma.PedidoWhereInput = {};
    if (lido === "nao_lidas") where.lido = false;
    else if (lido === "lidas") where.lido = true;

    if (busca) {
      const categoriasEncontradas = CATEGORIAS.filter((categoria) =>
        categoria.includes(busca.toLowerCase()),
      );
      const filtros: Prisma.PedidoWhereInput[] = [
        { nome: { contains: busca, mode: "insensitive" } },
        { tema: { contains: busca, mode: "insensitive" } },
      ];
      if (categoriasEncontradas.length > 0) {
        filtros.push({ categoria: { in: categoriasEncontradas } });
      }
      where.OR = filtros;
    }

    const [totalFiltrado, porLeitura, porStatus, porCategoria] = await Promise.all([
      prisma.pedido.count({ where }),
      prisma.pedido.groupBy({ by: ["lido"], _count: { _all: true } }),
      prisma.pedido.groupBy({ by: ["status"], _count: { _all: true } }),
      prisma.pedido.groupBy({ by: ["categoria"], _count: { _all: true } }),
    ]);

    const totalPaginas = Math.max(1, Math.ceil(totalFiltrado / porPagina));
    const paginaAtual = Math.min(paginaSolicitada, totalPaginas);

    const pedidos = await prisma.pedido.findMany({
      where,
      orderBy: { id: "desc" },
      select: CAMPOS_PEDIDO,
      skip: (paginaAtual - 1) * porPagina,
      take: porPagina,
    });

    return NextResponse.json(
      {
        itens: pedidos.map((p) => ({ ...p, status: p.status ?? "pending" })),
        total: totalFiltrado,
        pagina: paginaAtual,
        porPagina,
        totalPaginas,
        contadores: {
          total: porLeitura.reduce((soma, grupo) => soma + grupo._count._all, 0),
          naoLidas:
            porLeitura.find((grupo) => grupo.lido === false)?._count._all ?? 0,
          respondidas:
            porStatus.find((grupo) => grupo.status === "answered")?._count._all ?? 0,
          agradecimentos:
            porCategoria.find((grupo) => grupo.categoria === "agradecimento")?._count
              ._all ?? 0,
          testemunhos:
            porCategoria.find((grupo) => grupo.categoria === "testemunho")?._count
              ._all ?? 0,
        },
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Erro ao listar pedidos:", error);
    return NextResponse.json({ erro: "Erro ao buscar pedidos." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const url = new URL(request.url);
  const acao = url.searchParams.get("acao");

  if (acao) return acaoAdmin(request, acao);

  return criarPedido(request);
}

async function acaoAdmin(request: Request, acao: string) {
  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  const ip = ipCliente(request);

  if (!(await checarRateLimit(`pedidos_admin_${sessao.id}`, 60, 60))) {
    return NextResponse.json(
      { erro: "Muitas ações administrativas. Tente novamente em instantes." },
      { status: 429 },
    );
  }

  let payload: Record<string, unknown> = {};

  try {
    const corpo = await request.json();
    if (corpo && typeof corpo === "object") payload = corpo as Record<string, unknown>;
  } catch {
    payload = {};
  }

  if (acao === "marcar_lido") {
    const id = Number(payload.id);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ erro: "ID inválido." }, { status: 400 });
    }

    const lido = Boolean(payload.lido);

    try {
      await prisma.pedido.update({ where: { id }, data: { lido } });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return NextResponse.json({ erro: "Pedido não encontrado." }, { status: 404 });
      }
      throw error;
    }

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "pedido_marcar_lido",
      detalhes: `Pedido #${id} marcado como ${lido ? "lido" : "não lido"}.`,
      ip,
    });

    return NextResponse.json({ sucesso: true });
  }

  if (acao === "marcar_status") {
    const id = Number(payload.id);
    const status = String(payload.status ?? "") as PedidoStatus;

    if (!Number.isInteger(id) || id <= 0 || !STATUS.includes(status)) {
      return NextResponse.json({ erro: "Status inválido." }, { status: 400 });
    }

    try {
      await prisma.pedido.update({ where: { id }, data: { status } });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return NextResponse.json({ erro: "Pedido não encontrado." }, { status: 404 });
      }
      throw error;
    }

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "pedido_marcar_status",
      detalhes: `Pedido #${id} alterado para ${status}.`,
      ip,
    });

    return NextResponse.json({ sucesso: true });
  }

  if (acao === "marcar_todas_lidas") {
    const resultado = await prisma.pedido.updateMany({
      where: { lido: false },
      data: { lido: true },
    });

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "pedido_marcar_todas_lidas",
      detalhes: `${resultado.count} pedido(s) marcado(s) como lido(s).`,
      ip,
    });

    return NextResponse.json({ sucesso: true });
  }

  return NextResponse.json({ erro: "Ação desconhecida." }, { status: 400 });
}

async function criarPedido(request: Request) {
  const ip = ipCliente(request);

  if (!(await checarRateLimit(`pedido_${ip}`, 10, 3600))) {
    return NextResponse.json(
      { erro: "Muitas solicitações. Tente novamente mais tarde." },
      { status: 429 },
    );
  }

  if (!(await checarRateLimit("pedido_global", 300, 3600))) {
    return NextResponse.json(
      { erro: "Muitas solicitações no momento. Tente novamente mais tarde." },
      { status: 429 },
    );
  }

  let dados: Record<string, unknown>;

  try {
    const corpo = await request.json();
    if (!corpo || typeof corpo !== "object") throw new Error("inválido");
    dados = corpo as Record<string, unknown>;
  } catch {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  const nome = limitar(dados.nome, 255);
  const oracao = limitar(dados.oracao, 500);
  const categoriaBruta = String(dados.categoria ?? "pedido") as PedidoCategoria;
  const categoria = CATEGORIAS.includes(categoriaBruta) ? categoriaBruta : "pedido";

  if (!nome || !oracao) {
    return NextResponse.json({ erro: "Dados incompletos" }, { status: 400 });
  }

  if (dados.lgpd !== true) {
    return NextResponse.json(
      { erro: "É necessário aceitar a política de privacidade." },
      { status: 400 },
    );
  }

  let email = limitar(dados.email, 255);
  if (email && !emailValido(email)) email = "";

  // Coluna "telefone" é VARCHAR(20) no banco.
  const telefone = limitar(dados.telefone, 20);
  const tema = limitar(dados.tema, 100);

  try {
    await prisma.pedido.create({
      data: {
        nome,
        email: email || null,
        telefone: telefone || null,
        categoria,
        tema: tema || null,
        oracao,
        lgpd: true,
        status: "pending",
      },
    });

    // Notificações são enviadas depois da resposta para não atrasar o formulário.
    after(async () => {
      try {
        await notificarNovoPedido({ nome, email, telefone, categoria, tema, oracao });
      } catch (error) {
        console.error("Erro ao notificar novo pedido:", error);
      }
    });

    return NextResponse.json(
      { sucesso: true, mensagem: "Pedido criado com sucesso" },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro ao criar pedido:", error);
    return NextResponse.json({ erro: "Erro ao criar pedido." }, { status: 500 });
  }
}

async function notificarNovoPedido(pedido: {
  nome: string;
  email: string;
  telefone: string;
  categoria: string;
  tema: string;
  oracao: string;
}) {
  const { nome, email, telefone, categoria, tema, oracao } = pedido;

  const podeNotificarAdmin = await checarRateLimit(
    "pedido_notificacao_admin",
    60,
    3600,
  );

  if (podeNotificarAdmin) {
    const mensagemTelegram =
      "🚨 <b>Novo Pedido de Oração!</b>\n\n" +
      `👤 <b>Nome:</b> ${escapeHtml(nome)}\n` +
      `📞 <b>Tel:</b> ${telefone ? escapeHtml(telefone) : "Não informado"}\n` +
      `🏷 <b>Tema:</b> ${escapeHtml(tema)}\n` +
      `📝 <b>Pedido:</b> ${escapeHtml(oracao)}\n`;

    await enviarTelegram(mensagemTelegram);

    const emailAdmin = await obterConfiguracao("email_relatorio");

    if (emailAdmin) {
      await enviarEmail({
        para: emailAdmin,
        assunto: `Novo Pedido: ${nome.replace(/[\r\n]/g, " ")}`,
        html: htmlPedidoAdmin({ nome, email, telefone, categoria, tema, oracao }),
        replyTo: email || undefined,
      });
    }
  }

  if (email) {
    const podeConfirmar = await checarRateLimit(
      `email_confirmacao_${email.toLowerCase()}`,
      2,
      3600,
    );

    if (podeConfirmar) {
      await enviarEmail({
        para: email,
        assunto: "Recebemos seu pedido de oração - CCJV",
        html: htmlConfirmacaoPedido(nome),
        replyTo: (await obterConfiguracao("email_relatorio")) || undefined,
      });
    }
  }
}

export async function DELETE(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  const ip = ipCliente(request);

  if (!(await checarRateLimit(`pedidos_admin_${sessao.id}`, 60, 60))) {
    return NextResponse.json(
      { erro: "Muitas ações administrativas. Tente novamente em instantes." },
      { status: 429 },
    );
  }

  const id = Number(new URL(request.url).searchParams.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ erro: "ID inválido" }, { status: 400 });
  }

  try {
    await prisma.pedido.delete({ where: { id } });

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "pedido_excluir",
      detalhes: `Pedido #${id} removido.`,
      ip,
    });

    return NextResponse.json({ sucesso: true, mensagem: "Pedido removido" });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ erro: "Pedido não encontrado." }, { status: 404 });
    }

    console.error("Erro ao deletar pedido:", error);
    return NextResponse.json({ erro: "Erro ao deletar pedido." }, { status: 500 });
  }
}
