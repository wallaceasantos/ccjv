import { describe, expect, it } from "vitest";
import { normalizarSiteUrl } from "@/lib/config";

describe("normalizarSiteUrl", () => {
  it("mantém URLs com esquema e remove barra final", () => {
    expect(normalizarSiteUrl("https://ccjv.com.br/")).toBe("https://ccjv.com.br");
    expect(normalizarSiteUrl("https://ccjv.up.railway.app")).toBe(
      "https://ccjv.up.railway.app",
    );
  });

  it("adiciona https:// quando o domínio vem sem esquema", () => {
    expect(normalizarSiteUrl("ccjv.up.railway.app")).toBe(
      "https://ccjv.up.railway.app",
    );
    expect(normalizarSiteUrl("ccjv.up.railway.app/")).toBe(
      "https://ccjv.up.railway.app",
    );
  });

  it("remove aspas vindas de editores de variáveis", () => {
    expect(normalizarSiteUrl('"https://ccjv.up.railway.app"')).toBe(
      "https://ccjv.up.railway.app",
    );
  });

  it("usa o fallback do Railway quando vazio ou inválido", () => {
    expect(normalizarSiteUrl(undefined)).toBe("https://ccjv.up.railway.app");
    expect(normalizarSiteUrl("   ")).toBe("https://ccjv.up.railway.app");
    expect(normalizarSiteUrl("http://")).toBe("https://ccjv.up.railway.app");
  });

  it("usa o fallback informado quando aplicável", () => {
    expect(normalizarSiteUrl(undefined, "https://exemplo.com")).toBe(
      "https://exemplo.com",
    );
  });
});
