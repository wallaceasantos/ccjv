import { prisma } from "@/lib/db";

interface DadosAuditoria {
  usuario?: string | null;
  acao: string;
  detalhes?: string;
  ip?: string;
}

/**
 * Registra uma ação administrativa. Falhas de auditoria são apenas logadas
 * para não interromper a operação principal.
 */
export async function registrarAuditoria({
  usuario,
  acao,
  detalhes,
  ip,
}: DadosAuditoria): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        usuario: usuario ?? null,
        acao,
        detalhes: detalhes ?? null,
        ip: ip ?? null,
      },
    });
  } catch (error) {
    console.error("Falha ao registrar auditoria:", error);
  }
}
