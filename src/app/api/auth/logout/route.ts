import { NextResponse } from "next/server";
import { lerSessao, SESSION_COOKIE, opcoesCookie } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ipCliente } from "@/lib/rate-limit";
import { registrarAuditoria } from "@/lib/audit";
import { bloqueioCsrf } from "@/lib/csrf";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const sessao = await lerSessao();

  if (sessao) {
    try {
      await prisma.usuarioAdmin.update({
        where: { id: sessao.id },
        data: { versaoSessao: { increment: 1 } },
      });
    } catch (error) {
      console.error("Falha ao revogar sessão no logout:", error);
    }

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "logout",
      ip: ipCliente(request),
    });
  }

  const resposta = NextResponse.json({
    sucesso: true,
    mensagem: "Sessão encerrada.",
  });

  resposta.cookies.set(SESSION_COOKIE, "", { ...opcoesCookie(), maxAge: 0 });

  return resposta;
}
