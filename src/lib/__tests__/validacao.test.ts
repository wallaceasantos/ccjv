import { describe, expect, it } from "vitest";
import { celulaCsv, emailValido, limparUrl } from "@/lib/validacao";

describe("emailValido", () => {
  it("aceita e-mails válidos", () => {
    expect(emailValido("equipe@exemplo.com")).toBe(true);
    expect(emailValido("  pessoa@exemplo.com  ")).toBe(true);
  });

  it("rejeita e-mails inválidos", () => {
    expect(emailValido("sem-arroba")).toBe(false);
    expect(emailValido("a@b")).toBe(false);
    expect(emailValido("com espaco@exemplo.com")).toBe(false);
    expect(emailValido("")).toBe(false);
    expect(emailValido(`${"a".repeat(250)}@x.com`)).toBe(false);
  });
});

describe("limparUrl", () => {
  it("aceita URLs HTTPS públicas", () => {
    expect(limparUrl("https://example.com/capa.jpg")).toBe(
      "https://example.com/capa.jpg",
    );
  });

  it("rejeita protocolos não HTTPS e hosts privados", () => {
    expect(limparUrl("http://example.com/capa.jpg")).toBe("");
    expect(limparUrl("https://localhost/capa.jpg")).toBe("");
    expect(limparUrl("https://127.0.0.1/capa.jpg")).toBe("");
    expect(limparUrl("https://192.168.0.10/capa.jpg")).toBe("");
    expect(limparUrl("https://10.0.0.5/capa.jpg")).toBe("");
    expect(limparUrl("https://user:pass@example.com/capa.jpg")).toBe("");
  });

  it("aceita caminhos relativos apenas quando permitido", () => {
    expect(limparUrl("/images/capa.jpg", { permitirRelativa: true })).toBe(
      "/images/capa.jpg",
    );
    expect(limparUrl("/images/capa.jpg")).toBe("");
    expect(limparUrl("//evil.com/x.jpg", { permitirRelativa: true })).toBe("");
  });

  it("restringe vídeos ao YouTube quando exigido", () => {
    expect(
      limparUrl("https://www.youtube.com/watch?v=abc123", {
        apenasYoutube: true,
      }),
    ).toBe("https://www.youtube.com/watch?v=abc123");
    expect(
      limparUrl("https://youtu.be/abc123", { apenasYoutube: true }),
    ).toBe("https://youtu.be/abc123");
    expect(
      limparUrl("https://example.com/video.mp4", { apenasYoutube: true }),
    ).toBe("");
  });
});

describe("celulaCsv", () => {
  it("escapa aspas", () => {
    expect(celulaCsv('texto "citado"')).toBe('"texto ""citado"""');
  });

  it("neutraliza fórmulas de planilha", () => {
    expect(celulaCsv("=SOMA(1,2)")).toBe("\"'=SOMA(1,2)\"");
    expect(celulaCsv("+1")).toBe("\"'+1\"");
    expect(celulaCsv("-2")).toBe("\"'-2\"");
    expect(celulaCsv("@cmd")).toBe("\"'@cmd\"");
  });

  it("mantém texto comum intacto", () => {
    expect(celulaCsv("Oração")).toBe('"Oração"');
    expect(celulaCsv(123)).toBe('"123"');
  });
});
