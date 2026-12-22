import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { criarToken, lerSessao, naoAutorizado, opcoesCookie, SESSION_COOKIE } from "@/lib/auth";
import { checarRateLimit, ipCliente } from "@/lib/rate-limit";
import { registrarAuditoria } from "@/lib/audit";
import { bloqueioCsrf } from "@/lib/csrf";

export const dynamic = "force-dynamic";

const SENHA_MIN = 8;
const SENHA_MAX = 72;

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  const ip = ipCliente(request);

  if (!(await checarRateLimit(`senha_admin_${sessao.id}`, 5, 900))) {
    return NextResponse.json(
      { sucesso: false, erro: "Muitas tentativas. Tente novamente em 15 minutos." },
      { status: 429 },
    );
  }

  let dados: { senha_atual?: unknown; nova_senha?: unknown };

  try {
    const corpo = await request.json();
    if (!corpo || typeof corpo !== "object") throw new Error("inválido");
    dados = corpo as { senha_atual?: unknown; nova_senha?: unknown };
  } catch {
    return NextResponse.json(
      { sucesso: false, erro: "Dados inválidos." },
      { status: 400 },
    );
  }

  const senhaAtual = String(dados.senha_atual ?? "");
  const novaSenha = String(dados.nova_senha ?? "");

  if (!senhaAtual || !novaSenha) {
    return NextResponse.json(
      { sucesso: false, erro: "Informe a senha atual e a nova senha." },
      { status: 400 },
    );
  }

  if (novaSenha.length < SENHA_MIN || novaSenha.length > SENHA_MAX) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: `A nova senha deve ter entre ${SENHA_MIN} e ${SENHA_MAX} caracteres.`,
      },
      { status: 400 },
    );
  }

  try {
    const conta = await prisma.usuarioAdmin.findUnique({ where: { id: sessao.id } });
    if (!conta) return naoAutorizado();

    const atualConfere = await bcrypt.compare(senhaAtual, conta.senha);
    if (!atualConfere) {
      return NextResponse.json(
        { sucesso: false, erro: "Senha atual incorreta." },
        { status: 400 },
      );
    }

    const novaHash = await bcrypt.hash(novaSenha, 10);
    const atualizada = await prisma.usuarioAdmin.update({
      where: { id: conta.id },
      data: { senha: novaHash, versaoSessao: { increment: 1 } },
      select: { id: true, usuario: true, versaoSessao: true },
    });

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "senha_alterar",
      ip,
    });

    const token = await criarToken({
      id: atualizada.id,
      usuario: atualizada.usuario,
      versao: atualizada.versaoSessao,
    });

    const resposta = NextResponse.json({
      sucesso: true,
      mensagem: "Senha alterada com sucesso.",
    });
    resposta.cookies.set(SESSION_COOKIE, token, opcoesCookie());
    return resposta;
  } catch (error) {
    console.error("Erro ao alterar senha:", error);
    return NextResponse.json(
      { sucesso: false, erro: "Erro interno ao alterar senha." },
      { status: 500 },
    );
  }
}
