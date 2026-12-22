import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { criarToken, opcoesCookie, SESSION_COOKIE } from "@/lib/auth";
import { checarRateLimit, ipCliente, limparRateLimit } from "@/lib/rate-limit";
import { registrarAuditoria } from "@/lib/audit";
import { bloqueioCsrf } from "@/lib/csrf";

export const dynamic = "force-dynamic";

const HASH_FICTICIO =
  "$2b$10$6vrLjNl4wrRO7BqoRrthrOVq4IrW6/pNNc74rwYvHYz1P5BE5SMI.";

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const ip = ipCliente(request);

  if (!(await checarRateLimit(`login_${ip}`, 5, 900))) {
    return NextResponse.json(
      { sucesso: false, erro: "Muitas tentativas de login. Tente novamente em 15 minutos." },
      { status: 429 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { sucesso: false, erro: "Dados inválidos." },
      { status: 400 },
    );
  }

  const dados = body as { usuario?: unknown; senha?: unknown };
  const usuario = String(dados?.usuario ?? "").trim();
  const senha = String(dados?.senha ?? "");

  if (!usuario || !senha) {
    return NextResponse.json(
      { sucesso: false, erro: "Usuário e senha são obrigatórios." },
      { status: 400 },
    );
  }

  const chaveUsuario = `login_usuario_${usuario.toLowerCase()}`;

  if (!(await checarRateLimit(chaveUsuario, 10, 900))) {
    return NextResponse.json(
      { sucesso: false, erro: "Muitas tentativas de login. Tente novamente em 15 minutos." },
      { status: 429 },
    );
  }

  try {
    const conta = await prisma.usuarioAdmin.findUnique({ where: { usuario } });
    const senhaValida = await bcrypt.compare(senha, conta?.senha ?? HASH_FICTICIO);

    if (!conta || !senhaValida) {
      return NextResponse.json(
        { sucesso: false, erro: "Usuário ou senha incorretos." },
        { status: 401 },
      );
    }

    try {
      await Promise.all([
        limparRateLimit(`login_${ip}`),
        limparRateLimit(chaveUsuario),
      ]);
    } catch (error) {
      console.error("Falha ao limpar rate limit de login:", error);
    }

    await registrarAuditoria({
      usuario: conta.usuario,
      acao: "login",
      ip,
    });

    const token = await criarToken({
      id: conta.id,
      usuario: conta.usuario,
      versao: conta.versaoSessao,
    });
    const resposta = NextResponse.json({
      sucesso: true,
      mensagem: "Login realizado com sucesso!",
    });

    resposta.cookies.set(SESSION_COOKIE, token, opcoesCookie());
    return resposta;
  } catch (error) {
    console.error("Erro no login:", error);
    return NextResponse.json(
      { sucesso: false, erro: "Erro interno no servidor." },
      { status: 500 },
    );
  }
}
