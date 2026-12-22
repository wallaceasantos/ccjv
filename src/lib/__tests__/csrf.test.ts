import { describe, expect, it } from "vitest";
import { bloqueioCsrf } from "@/lib/csrf";

function requisicao(headers: Record<string, string>): Request {
  return new Request("http://localhost:3000/api/teste", {
    method: "POST",
    headers,
  });
}

describe("bloqueioCsrf", () => {
  it("permite requisições sem Origin (curl/server-to-server)", () => {
    expect(bloqueioCsrf(requisicao({ host: "localhost:3000" }))).toBeNull();
  });

  it("permite Origin com o mesmo host", () => {
    expect(
      bloqueioCsrf(
        requisicao({ host: "localhost:3000", origin: "http://localhost:3000" }),
      ),
    ).toBeNull();
  });

  it("permite Origin com host encaminhado pelo proxy", () => {
    expect(
      bloqueioCsrf(
        requisicao({
          host: "127.0.0.1:3000",
          "x-forwarded-host": "ccjv.com.br",
          origin: "https://ccjv.com.br",
        }),
      ),
    ).toBeNull();
  });

  it("bloqueia requisição marcada como cross-site", () => {
    const resposta = bloqueioCsrf(
      requisicao({
        host: "ccjv.com.br",
        origin: "https://ccjv.com.br",
        "sec-fetch-site": "cross-site",
      }),
    );
    expect(resposta?.status).toBe(403);
  });

  it("bloqueia Origin de outro domínio", () => {
    const resposta = bloqueioCsrf(
      requisicao({ host: "ccjv.com.br", origin: "https://evil.com" }),
    );
    expect(resposta?.status).toBe(403);
  });

  it("bloqueia Origin inválido", () => {
    const resposta = bloqueioCsrf(
      requisicao({ host: "ccjv.com.br", origin: "não-é-url" }),
    );
    expect(resposta?.status).toBe(403);
  });
});
