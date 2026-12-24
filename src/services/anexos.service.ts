import { api } from "@/lib/api";
import { apiFetch } from "@/lib/http";
import type { AnexoPublicacao } from "@/lib/anexos";

interface RespostaAnexo {
  sucesso?: boolean;
  erro?: string;
  anexo?: AnexoPublicacao;
}

export const anexosService = {
  async enviar(
    publicacaoId: number,
    arquivo: File,
  ): Promise<AnexoPublicacao> {
    const form = new FormData();
    form.append("publicacaoId", String(publicacaoId));
    form.append("arquivo", arquivo);

    const response = await apiFetch(api.anexos, {
      method: "POST",
      body: form,
    });
    const result = (await response.json().catch(() => null)) as RespostaAnexo | null;

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error("Não autorizado. Faça login.");
      }
      throw new Error(result?.erro || "Erro ao enviar anexo.");
    }

    if (!result?.anexo) throw new Error("Resposta inválida do servidor.");
    return result.anexo;
  },

  async remover(id: number): Promise<void> {
    const response = await apiFetch(`${api.anexos}?id=${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const result = (await response.json().catch(() => null)) as RespostaAnexo | null;
      if (response.status === 401 || response.status === 403) {
        throw new Error("Não autorizado. Faça login.");
      }
      throw new Error(result?.erro || "Erro ao remover anexo.");
    }
  },
};
