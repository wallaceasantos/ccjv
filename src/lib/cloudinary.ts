import { randomUUID } from "node:crypto";
import { v2 as cloudinary } from "cloudinary";
import {
  ANEXO_IMAGEM_MAX_BYTES,
  ANEXO_PDF_MAX_BYTES,
  type AnexoTipo,
} from "@/lib/anexos";

const PASTA_CLOUDINARY = "ccjv/publicacoes";

interface CredenciaisCloudinary {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

function credenciais(): CredenciaisCloudinary | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

function configurarCloudinary(): boolean {
  const cred = credenciais();
  if (!cred) return false;

  cloudinary.config({
    cloud_name: cred.cloudName,
    api_key: cred.apiKey,
    api_secret: cred.apiSecret,
    secure: true,
  });
  return true;
}

export function cloudinaryConfigurado(): boolean {
  return credenciais() !== null;
}

export interface ArquivoValidado {
  buffer: Buffer;
  tipo: AnexoTipo;
  mime: string;
  nomeOriginal: string;
}

export type ResultadoValidacaoAnexo =
  | { ok: true; arquivo: ArquivoValidado }
  | { ok: false; erro: string };

function detectarAssinatura(
  buffer: Buffer,
): { tipo: AnexoTipo; mime: string } | null {
  if (
    buffer.length >= 5 &&
    buffer.subarray(0, 5).toString("ascii") === "%PDF-"
  ) {
    return { tipo: "pdf", mime: "application/pdf" };
  }

  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return { tipo: "imagem", mime: "image/jpeg" };
  }

  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { tipo: "imagem", mime: "image/png" };
  }

  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { tipo: "imagem", mime: "image/webp" };
  }

  if (
    buffer.length >= 12 &&
    buffer.subarray(4, 8).toString("ascii") === "ftyp"
  ) {
    const marca = buffer.subarray(8, 12).toString("ascii");
    if (marca === "avif" || marca === "avis") {
      return { tipo: "imagem", mime: "image/avif" };
    }
  }

  return null;
}

function sanitizarNome(nome: string | undefined): string {
  const limpo = Array.from(String(nome ?? ""))
    .filter((caractere) => {
      const codigo = caractere.charCodeAt(0);
      return codigo >= 32 && caractere !== "\\" && caractere !== "/";
    })
    .join("")
    .trim();

  return (limpo || "arquivo").slice(0, 200);
}

export function validarArquivoAnexo(entrada: {
  buffer: Buffer;
  nome?: string;
}): ResultadoValidacaoAnexo {
  const { buffer } = entrada;

  if (!buffer || buffer.length === 0) {
    return { ok: false, erro: "Arquivo vazio." };
  }

  if (buffer.length > ANEXO_PDF_MAX_BYTES) {
    return { ok: false, erro: "Arquivo muito grande (máximo de 20 MB)." };
  }

  const assinatura = detectarAssinatura(buffer);
  if (!assinatura) {
    return {
      ok: false,
      erro:
        "Formato não suportado. Envie imagens JPG, PNG, WebP ou AVIF, ou um PDF.",
    };
  }

  if (
    assinatura.tipo === "imagem" &&
    buffer.length > ANEXO_IMAGEM_MAX_BYTES
  ) {
    return { ok: false, erro: "Imagem muito grande (máximo de 10 MB)." };
  }

  return {
    ok: true,
    arquivo: {
      buffer,
      tipo: assinatura.tipo,
      mime: assinatura.mime,
      nomeOriginal: sanitizarNome(entrada.nome),
    },
  };
}

export interface AnexoEnviado {
  publicId: string;
  url: string;
}

export async function enviarParaCloudinary(
  arquivo: ArquivoValidado,
): Promise<AnexoEnviado> {
  if (!configurarCloudinary()) {
    throw new Error("Cloudinary não configurado.");
  }

  const id = randomUUID();
  const publicId = arquivo.tipo === "pdf" ? `${id}.pdf` : id;
  const resourceType = arquivo.tipo === "pdf" ? "raw" : "image";

  return new Promise((resolve, reject) => {
    const upload = cloudinary.uploader.upload_stream(
      {
        folder: PASTA_CLOUDINARY,
        public_id: publicId,
        resource_type: resourceType,
        overwrite: false,
        invalidate: true,
        use_filename: false,
        unique_filename: false,
      },
      (error, resultado) => {
        if (error || !resultado?.public_id || !resultado.secure_url) {
          reject(error ?? new Error("Resposta inválida do Cloudinary."));
          return;
        }

        resolve({
          publicId: resultado.public_id,
          url: resultado.secure_url,
        });
      },
    );

    upload.end(arquivo.buffer);
  });
}

export async function removerDoCloudinary(
  publicId: string,
  tipo: AnexoTipo,
): Promise<boolean> {
  if (!configurarCloudinary()) return false;

  try {
    const resultado = await cloudinary.uploader.destroy(publicId, {
      resource_type: tipo === "pdf" ? "raw" : "image",
      invalidate: true,
    });

    return resultado.result === "ok" || resultado.result === "not found";
  } catch (error) {
    console.error("Falha ao remover arquivo no Cloudinary:", error);
    return false;
  }
}
