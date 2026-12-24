export type AnexoTipo = "imagem" | "pdf";

export interface AnexoPublicacao {
  id: number;
  tipo: AnexoTipo;
  nome_original: string;
  url: string;
  mime: string;
  tamanho: number;
  ordem: number;
}

export const ANEXO_IMAGEM_MAX_BYTES = 10 * 1024 * 1024;
export const ANEXO_PDF_MAX_BYTES = 20 * 1024 * 1024;
export const ANEXO_MAX_POR_PUBLICACAO = 10;
export const ANEXO_ACCEPT =
  "image/jpeg,image/png,image/webp,image/avif,application/pdf";

export function formatarTamanho(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function urlImagemAnexo(url: string, largura = 1200): string {
  if (!url) return "";
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }
  if (/\/upload\/[^/]*f_auto/.test(url)) return url;
  return url.replace(
    "/upload/",
    `/upload/f_auto,q_auto,w_${Math.max(1, Math.floor(largura))}/`,
  );
}
