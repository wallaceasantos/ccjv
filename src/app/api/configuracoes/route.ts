import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { lerSessao, naoAutorizado } from "@/lib/auth";
import { checarRateLimit, ipCliente } from "@/lib/rate-limit";
import { registrarAuditoria } from "@/lib/audit";
import { obterConfiguracao } from "@/lib/notificacoes";
import { emailValido } from "@/lib/validacao";
import { bloqueioCsrf } from "@/lib/csrf";

export const dynamic = "force-dynamic";

export async function GET() {
  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  const [token, chatId, email] = await Promise.all([
    obterConfiguracao("telegram_bot_token"),
    obterConfiguracao("telegram_chat_id"),
    obterConfiguracao("email_relatorio"),
  ]);

  return NextResponse.json(
    {
      telegram_bot_token_configurado: token !== "",
      telegram_chat_id: chatId,
      email_relatorio: email,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  if (!(await checarRateLimit(`configuracoes_admin_${sessao.id}`, 20, 60))) {
    return NextResponse.json(
      { erro: "Muitas tentativas. Tente novamente em instantes." },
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

  const atualizacoes: { chave: string; valor: string }[] = [];

  // O token só é sobrescrito quando um valor novo é enviado (vazio não apaga).
  const token = String(dados.telegram_bot_token ?? "").trim().slice(0, 255);
  if (token) atualizacoes.push({ chave: "telegram_bot_token", valor: token });

  const limites: Record<string, number> = {
    telegram_chat_id: 100,
    email_relatorio: 255,
  };

  for (const chave of ["telegram_chat_id", "email_relatorio"]) {
    if (dados[chave] !== undefined) {
      const valor = String(dados[chave] ?? "").trim().slice(0, limites[chave] ?? 255);
      if (chave === "email_relatorio" && valor && !emailValido(valor)) {
        return NextResponse.json(
          { erro: "Informe um e-mail válido para o relatório." },
          { status: 400 },
        );
      }
      atualizacoes.push({ chave, valor });
    }
  }

  try {
    for (const item of atualizacoes) {
      await prisma.configuracao.upsert({
        where: { chave: item.chave },
        create: { chave: item.chave, valor: item.valor },
        update: { valor: item.valor },
      });
    }

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "configuracoes_salvar",
      // Nunca registra os valores (podem conter tokens).
      detalhes: `Chaves atualizadas: ${atualizacoes.map((item) => item.chave).join(", ") || "nenhuma"}.`,
      ip: ipCliente(request),
    });

    return NextResponse.json({
      sucesso: true,
      mensagem: "Configurações salvas com sucesso.",
    });
  } catch (error) {
    console.error("Erro ao salvar configurações:", error);
    return NextResponse.json({ erro: "Erro ao salvar configurações." }, { status: 500 });
  }
}
