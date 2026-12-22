import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { lerSessao, naoAutorizado } from "@/lib/auth";
import { checarRateLimit, ipCliente } from "@/lib/rate-limit";
import { registrarAuditoria } from "@/lib/audit";
import { enviarEmail, htmlRelatorioPedidos, obterConfiguracao } from "@/lib/notificacoes";
import { bloqueioCsrf } from "@/lib/csrf";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  if (!(await checarRateLimit(`relatorio_email_${sessao.id}`, 10, 3600))) {
    return NextResponse.json(
      { sucesso: false, erro: "Muitos relatórios enviados. Tente novamente em instantes." },
      { status: 429 },
    );
  }

  try {
    const pedidos = await prisma.pedido.findMany({
      orderBy: { id: "desc" },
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
        sucesso: false,
        mensagem: "Nenhum pedido encontrado no banco de dados.",
      });
    }

    const destino = await obterConfiguracao("email_relatorio");

    if (!destino) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "E-mail de relatório não configurado. Informe um destinatário nas configurações.",
        },
        { status: 400 },
      );
    }

    const enviado = await enviarEmail({
      para: destino,
      assunto: `Relatório de Pedidos de Oração - ${new Date().toLocaleDateString("pt-BR")}`,
      html: htmlRelatorioPedidos(pedidos),
    });

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "relatorio_email",
      detalhes: `Relatório com ${pedidos.length} pedido(s) ${enviado ? "enviado" : "não enviado"} para ${destino}.`,
      ip: ipCliente(request),
    });

    if (!enviado) {
      return NextResponse.json(
        { sucesso: false, erro: "Falha ao enviar o e-mail. Verifique as configurações SMTP." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: `Relatório enviado com sucesso para ${destino}`,
    });
  } catch (error) {
    console.error("Erro ao gerar relatório:", error);
    return NextResponse.json({ sucesso: false, erro: "Erro interno ao gerar relatório." }, { status: 500 });
  }
}
