import { describe, expect, it } from "vitest";
import { validarArquivoAnexo } from "@/lib/cloudinary";

const PDF = Buffer.concat([
  Buffer.from("%PDF-1.7\n"),
  Buffer.from("conteudo do pdf"),
]);

const JPEG = Buffer.concat([
  Buffer.from([0xff, 0xd8, 0xff, 0xe0]),
  Buffer.alloc(16),
]);

const PNG = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  Buffer.alloc(16),
]);

const WEBP = Buffer.concat([
  Buffer.from("RIFF"),
  Buffer.from([0x24, 0x00, 0x00, 0x00]),
  Buffer.from("WEBPVP8 "),
  Buffer.alloc(8),
]);

const AVIF = Buffer.concat([
  Buffer.from([0x00, 0x00, 0x00, 0x18]),
  Buffer.from("ftypavif"),
  Buffer.alloc(8),
]);

describe("validarArquivoAnexo", () => {
  it("aceita PDF e retorna metadados", () => {
    const resultado = validarArquivoAnexo({ buffer: PDF, nome: "estudo.pdf" });

    expect(resultado.ok).toBe(true);
    if (resultado.ok) {
      expect(resultado.arquivo.tipo).toBe("pdf");
      expect(resultado.arquivo.mime).toBe("application/pdf");
      expect(resultado.arquivo.nomeOriginal).toBe("estudo.pdf");
    }
  });

  it("detecta imagens JPG, PNG, WebP e AVIF pela assinatura", () => {
    const esperados = [
      [JPEG, "image/jpeg"],
      [PNG, "image/png"],
      [WEBP, "image/webp"],
      [AVIF, "image/avif"],
    ] as const;

    for (const [buffer, mime] of esperados) {
      const resultado = validarArquivoAnexo({ buffer, nome: "foto" });
      expect(resultado.ok).toBe(true);
      if (resultado.ok) {
        expect(resultado.arquivo.tipo).toBe("imagem");
        expect(resultado.arquivo.mime).toBe(mime);
      }
    }
  });

  it("rejeita arquivo vazio e formato desconhecido", () => {
    expect(validarArquivoAnexo({ buffer: Buffer.alloc(0) }).ok).toBe(false);
    expect(
      validarArquivoAnexo({ buffer: Buffer.from("texto qualquer") }).ok,
    ).toBe(false);
    expect(
      validarArquivoAnexo({
        buffer: Buffer.from("<svg xmlns='http://www.w3.org/2000/svg'></svg>"),
      }).ok,
    ).toBe(false);
  });

  it("sanitiza o nome original e aplica fallback", () => {
    const comSeparadores = validarArquivoAnexo({
      buffer: PDF,
      nome: "  pasta/../doc.pdf  ",
    });

    expect(comSeparadores.ok).toBe(true);
    if (comSeparadores.ok) {
      expect(comSeparadores.arquivo.nomeOriginal).not.toContain("/");
      expect(comSeparadores.arquivo.nomeOriginal).not.toContain("\\");
    }

    const semNome = validarArquivoAnexo({ buffer: PDF, nome: "   " });
    expect(semNome.ok).toBe(true);
    if (semNome.ok) {
      expect(semNome.arquivo.nomeOriginal).toBe("arquivo");
    }
  });
});
