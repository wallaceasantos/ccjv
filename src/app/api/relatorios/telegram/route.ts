import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { lerSessao, naoAutorizado } from "@/lib/auth";
import { checarRateLimit, ipCliente } from "@/lib/rate-limit";
import { registrarAuditoria } from "@/lib/audit";
import { blocosTelegram, enviarTelegramEmBlocos } from "@/lib/notificacoes";
import { bloqueioCsrf } from "@/lib/csrf";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  if (!(await checarRateLimit(`relatorio_telegram_${sessao.id}`, 10, 3600))) {
    return NextResponse.json(
      { sucesso: false, erro: "Muitos relatórios enviados. Tente novamente em instantes." },
      { status: 429 },
    );
  }

  try {
    const pedidos = await prisma.pedido.findMany({
      orderBy: { data: "desc" },
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        categoria: true,
        tema: true,
        oracao: true,
        data: true,
      },
    });

    if (pedidos.length === 0) {
      return NextResponse.json({
        sucesso: true,
        mensagem: "Nenhum pedido encontrado.",
      });
    }

    const enviado = await enviarTelegramEmBlocos(
      blocosTelegram(pedidos, "🙏 <b>Relatório de Orações - CCJV</b>"),
    );

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "relatorio_telegram",
      detalhes: `Relatório com ${pedidos.length} pedido(s) ${enviado ? "enviado" : "não enviado"} para o Telegram.`,
      ip: ipCliente(request),
    });

    if (!enviado) {
      return NextResponse.json(
        { sucesso: false, erro: "Falha ao enviar o relatório. Verifique as configurações do Telegram." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: "Relatório enviado para o Telegram com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao enviar relatório no Telegram:", error);
    return NextResponse.json({ sucesso: false, erro: "Erro interno ao gerar relatório." }, { status: 500 });
  }
}
