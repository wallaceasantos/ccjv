/**
 * Cliente HTTP padrão da aplicação.
 * Centraliza o envio de cookies de sessão (credentials) e os headers JSON.
 */

/**
 * Wrapper de fetch com headers e credenciais padronizados.
 */
export async function apiFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const { headers, ...rest } = options;
  const ehFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;

  return fetch(url, {
    credentials: 'include',
    ...rest,
    headers: {
      ...(ehFormData ? {} : { 'Content-Type': 'application/json' }),
      ...headers,
    },
  });
}
