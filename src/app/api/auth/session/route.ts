import { NextResponse } from "next/server";
import { lerSessao } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const sessao = await lerSessao();

  return NextResponse.json(
    { logado: sessao !== null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
