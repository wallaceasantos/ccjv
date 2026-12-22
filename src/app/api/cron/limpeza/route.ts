import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { limparRateLimitsExpirados } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const DIAS_PEDIDOS = 60;
const DIAS_TESTEMUNHOS = 90;

function diasAtras(dias: number): Date {
  return new Date(Date.now() - dias * 24 * 60 * 60 * 1000);
}

function autorizado(request: Request): boolean {
  const segredo = process.env.CRON_SECRET;
  if (!segredo) return false;

  const cabecalho = request.headers.get("authorization") ?? "";
  const esperado = `Bearer ${segredo}`;
  const recebidoBuffer = Buffer.from(cabecalho);
  const esperadoBuffer = Buffer.from(esperado);

  if (recebidoBuffer.length !== esperadoBuffer.length) return false;
  return timingSafeEqual(recebidoBuffer, esperadoBuffer);
}

async function executar(request: Request) {
  if (!autorizado(request)) {
    return NextResponse.json({ erro: "Acesso negado." }, { status: 401 });
  }

  try {
    const pedidosAntigos = await prisma.pedido.deleteMany({
      where: {
        data: { lt: diasAtras(DIAS_PEDIDOS) },
        categoria: { not: "testemunho" },
      },
    });

    const testemunhosAntigos = await prisma.pedido.deleteMany({
      where: {
        data: { lt: diasAtras(DIAS_TESTEMUNHOS) },
        categoria: "testemunho",
      },
    });

    const rateLimitsRemovidos = await limparRateLimitsExpirados();

    return NextResponse.json({
      sucesso: true,
      removidos: {
        pedidos: pedidosAntigos.count,
        testemunhos: testemunhosAntigos.count,
        rateLimits: rateLimitsRemovidos,
      },
      executadoEm: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Erro na limpeza:", error);
    return NextResponse.json({ erro: "Erro interno ao executar a limpeza." }, { status: 500 });
  }
}

export async function GET(request: Request) {
  return executar(request);
}

export async function POST(request: Request) {
  return executar(request);
}
