/**
 * Configurações da Aplicação
 * Variáveis NEXT_PUBLIC_* são embutidas no bundle em tempo de build.
 */

interface EnvConfig {
  apiUrl: string;
  siteUrl: string;
  youtubeChannel: string;
  gaMeasurementId: string;
}

export const SITE_URL_PADRAO = "https://ccjv.up.railway.app";

export function normalizarSiteUrl(
  valor: string | undefined,
  fallback = SITE_URL_PADRAO,
): string {
  const bruto = (valor ?? "").trim().replace(/^["']|["']$/g, "");
  if (!bruto) return fallback;

  const comEsquema = /^https?:\/\//i.test(bruto) ? bruto : `https://${bruto}`;

  try {
    const url = new URL(comEsquema);
    const caminho = url.pathname.replace(/\/+$/, "");
    return `${url.origin}${caminho}`;
  } catch {
    return fallback;
  }
}

export const config: EnvConfig = Object.freeze({
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "/api",
  siteUrl: normalizarSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  youtubeChannel:
    process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL || "@igrejacomunidadecristajesu8991",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
});
