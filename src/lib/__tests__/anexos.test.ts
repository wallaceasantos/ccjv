import { describe, expect, it } from "vitest";
import { formatarTamanho, urlImagemAnexo } from "@/lib/anexos";

describe("formatarTamanho", () => {
  it("formata bytes, KB e MB", () => {
    expect(formatarTamanho(512)).toBe("512 B");
    expect(formatarTamanho(2048)).toBe("2 KB");
    expect(formatarTamanho(1024 * 1024)).toBe("1.0 MB");
    expect(formatarTamanho(1.5 * 1024 * 1024)).toBe("1.5 MB");
  });

  it("retorna vazio para valores inválidos", () => {
    expect(formatarTamanho(0)).toBe("");
    expect(formatarTamanho(-5)).toBe("");
    expect(formatarTamanho(Number.NaN)).toBe("");
  });
});

describe("urlImagemAnexo", () => {
  const base =
    "https://res.cloudinary.com/ccjv/image/upload/v123/ccjv/publicacoes/foto.jpg";

  it("aplica transformação de otimização em URLs do Cloudinary", () => {
    expect(urlImagemAnexo(base, 1200)).toBe(
      "https://res.cloudinary.com/ccjv/image/upload/f_auto,q_auto,w_1200/v123/ccjv/publicacoes/foto.jpg",
    );
    expect(urlImagemAnexo(base, 600)).toContain("/upload/f_auto,q_auto,w_600/");
  });

  it("não duplica transformação quando já existe f_auto", () => {
    const jaOtimizada =
      "https://res.cloudinary.com/ccjv/image/upload/f_auto,q_auto,w_800/v123/foto.jpg";

    expect(urlImagemAnexo(jaOtimizada, 1200)).toBe(jaOtimizada);
  });

  it("mantém URLs locais e de outros hosts intactas", () => {
    expect(urlImagemAnexo("/images/foto.jpg", 1200)).toBe("/images/foto.jpg");
    expect(urlImagemAnexo("https://example.com/foto.jpg", 1200)).toBe(
      "https://example.com/foto.jpg",
    );
    expect(urlImagemAnexo("", 1200)).toBe("");
  });
});
