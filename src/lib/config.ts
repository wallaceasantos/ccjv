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

export const config: EnvConfig = Object.freeze({
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "/api",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ccjv.com.br",
  youtubeChannel:
    process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL || "@igrejacomunidadecristajesu8991",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
});
