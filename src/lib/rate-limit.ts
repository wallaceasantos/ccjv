import { prisma } from "@/lib/db";

/**
 * Rate limit persistido no PostgreSQL (sobrevive a restart e funciona com
 * múltiplas instâncias, diferente do contador em memória).
 *
 * O INSERT ... ON CONFLICT ... RETURNING é atômico: a contagem é incrementada
 * e lida na mesma operação, evitando corrida entre requisições concorrentes.
 */
export async function checarRateLimit(
  chave: string,
  maximo: number,
  janelaSegundos: number,
): Promise<boolean> {
  const agora = new Date();
  const expiraEm = new Date(agora.getTime() + janelaSegundos * 1000);

  const registros = await prisma.$queryRaw<{ contagem: number }[]>`
    INSERT INTO "rate_limits" ("chave", "contagem", "expira_em")
    VALUES (${chave}, 1, ${expiraEm})
    ON CONFLICT ("chave") DO UPDATE
      SET "contagem" = CASE
            WHEN "rate_limits"."expira_em" <= ${agora} THEN 1
            ELSE "rate_limits"."contagem" + 1
          END,
          "expira_em" = CASE
            WHEN "rate_limits"."expira_em" <= ${agora} THEN ${expiraEm}
            ELSE "rate_limits"."expira_em"
          END
    RETURNING "contagem"
  `;

  const contagem = Number(registros[0]?.contagem ?? 1);
  return contagem <= maximo;
}

/** Remove o contador de uma chave (ex.: após login bem-sucedido). */
export async function limparRateLimit(chave: string): Promise<void> {
  await prisma.rateLimit.deleteMany({ where: { chave } });
}

/** Remove contadores expirados (chamado pelo cron de limpeza). */
export async function limparRateLimitsExpirados(): Promise<number> {
  const resultado = await prisma.rateLimit.deleteMany({
    where: { expiraEm: { lt: new Date() } },
  });

  return resultado.count;
}

function saltosDeProxy(): number {
  const configurado = Number(process.env.TRUSTED_PROXY_HOPS ?? "1");
  return Number.isFinite(configurado) && configurado >= 0 ? Math.floor(configurado) : 1;
}

/**
 * Extrai o IP do cliente. A cadeia X-Forwarded-For pode começar com valores
 * forjados pelo próprio cliente, então usamos a posição acrescentada pelo(s)
 * proxy(s) confiável(is), da direita para a esquerda. Configure quantos proxies
 * confiáveis existem com TRUSTED_PROXY_HOPS (padrão: 1).
 */
export function ipCliente(request: Request): string {
  const encaminhado = request.headers.get("x-forwarded-for");

  if (encaminhado) {
    const partes = encaminhado
      .split(",")
      .map((parte) => parte.trim())
      .filter(Boolean);

    if (partes.length > 0) {
      const saltos = Math.max(saltosDeProxy(), 1);
      const indice = Math.max(0, partes.length - saltos);
      return partes[indice] ?? "unknown";
    }
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}
