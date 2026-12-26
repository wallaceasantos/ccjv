import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  cacheOnFrontEndNav: true,
  reloadOnOnline: true,
  // Mantém o cache padrão de assets/páginas, mas as rotas customizadas abaixo
  // (registradas antes das padrão) garantem que API e /admin nunca sejam cacheadas.
  extendDefaultRuntimeCaching: true,
  // Imagens NÃO entram no precache: elas já são cacheadas sob demanda pelas
  // rotas de runtime do Workbox. Precacheadas, pesavam >1 MB na 1ª visita.
  publicExcludes: ["!**/images/**", "!**/*.map"],
  workboxOptions: {
    maximumFileSizeToCacheInBytes: 2 * 1024 * 1024,
    cleanupOutdatedCaches: true,
    navigateFallbackDenylist: [/^\/api\//, /^\/admin(?:\/|$)/],
    exclude: [
      /\/_next\/static\/.*(?<!\.p)\.woff2/,
      /\.map$/,
      /^manifest.*\.js$/,
      /\/app\/admin\//,
    ],
    // Limpa caches antigos (respostas de API e páginas do admin) na ativação.
    importScripts: ["/pwa-cleanup.js"],
    runtimeCaching: [
      {
        // Substitui a rota padrão "apis" (NetworkFirst) por NetworkOnly:
        // respostas com dados sensíveis nunca vão para o Cache Storage.
        urlPattern: ({ url, sameOrigin }) =>
          sameOrigin && url.pathname.startsWith("/api/"),
        handler: "NetworkOnly",
        method: "GET",
        options: { cacheName: "apis" },
      },
      {
        urlPattern: ({ url, sameOrigin }) =>
          sameOrigin &&
          (url.pathname === "/admin" || url.pathname.startsWith("/admin/")),
        handler: "NetworkOnly",
        method: "GET",
      },
      {
        urlPattern: ({ url, sameOrigin }) =>
          sameOrigin &&
          url.pathname.startsWith("/_next/static/chunks/app/admin/"),
        handler: "NetworkOnly",
        method: "GET",
      },
    ],
  },
});

const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://cdn.jsdelivr.net https://vlibras.gov.br https://*.vlibras.gov.br https://*.gov.br`,
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://cdn.jsdelivr.net https://vlibras.gov.br",
  `connect-src 'self' ${isDev ? "ws: wss:" : ""} https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://cdn.jsdelivr.net https://us.i.posthog.com https://us-assets.i.posthog.com https://vlibras.gov.br https://*.vlibras.gov.br https://*.gov.br`,
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://maps.google.com https://www.google.com.br https://maps.google.com.br https://cdn.jsdelivr.net https://vlibras.gov.br https://*.vlibras.gov.br https://*.gov.br",
  "media-src 'self' https: blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["@prisma/client", "bcryptjs", "cloudinary"],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
        ],
      },
    ];
  },
};

export default withPWA(nextConfig);
