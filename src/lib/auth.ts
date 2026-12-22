import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/db";

export const SESSION_COOKIE = "ccjv_session";
const SESSAO_SEGUNDOS = 60 * 60 * 24 * 7;

export interface Sessao {
  id: number;
  usuario: string;
  versao: number;
}

function segredo(): Uint8Array {
  const valor = process.env.AUTH_SECRET;

  if (!valor) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("AUTH_SECRET não definido. Configure a variável no ambiente.");
    }
    return new TextEncoder().encode("dev-secret-nao-use-em-producao");
  }

  return new TextEncoder().encode(valor);
}

export function opcoesCookie() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSAO_SEGUNDOS,
  };
}

export async function criarToken(sessao: Sessao): Promise<string> {
  return new SignJWT({ usuario: sessao.usuario, versao: sessao.versao })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(sessao.id))
    .setIssuedAt()
    .setExpirationTime(`${SESSAO_SEGUNDOS}s`)
    .sign(segredo());
}

export async function lerSessao(): Promise<Sessao | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, segredo());
    const id = Number(payload.sub);
    const versao = Number(payload.versao ?? 0);

    if (!Number.isInteger(id) || id <= 0) return null;
    if (!Number.isInteger(versao) || versao < 0) return null;

    const conta = await prisma.usuarioAdmin.findUnique({
      where: { id },
      select: { id: true, usuario: true, versaoSessao: true },
    });

    if (!conta || conta.versaoSessao !== versao) return null;

    return { id: conta.id, usuario: conta.usuario, versao: conta.versaoSessao };
  } catch {
    return null;
  }
}

export function naoAutorizado() {
  return Response.json({ erro: "Acesso não autorizado. Faça login." }, { status: 401 });
}
