/* Limpa caches antigos do PWA que podiam guardar dados sensíveis.
 *
 * Versões anteriores do service worker cacheavam respostas GET de /api/*
 * no cache "apis" e páginas de /admin nos caches de navegação. Este script é
 * importado pelo service worker gerado e roda a cada ativação.
 */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Remove por completo o cache de respostas da API.
      await caches.delete("apis");

      // Remove apenas as entradas de /admin dos caches de páginas/RSC.
      const cachesDePagina = [
        "pages",
        "pages-rsc",
        "pages-rsc-prefetch",
        "next-data",
      ];

      await Promise.all(
        cachesDePagina.map(async (nome) => {
          if (!(await caches.has(nome))) return;

          const cache = await caches.open(nome);
          const requisicoes = await cache.keys();

          await Promise.all(
            requisicoes
              .filter((requisicao) => {
                try {
                  const { pathname } = new URL(requisicao.url);
                  return pathname === "/admin" || pathname.startsWith("/admin/");
                } catch {
                  return false;
                }
              })
              .map((requisicao) => cache.delete(requisicao)),
          );
        }),
      );
    })(),
  );
});
