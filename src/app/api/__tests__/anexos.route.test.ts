import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST, DELETE } from "@/app/api/anexos/route";
import { lerSessao } from "@/lib/auth";
import { prisma } from "@/lib/db";
import {
  cloudinaryConfigurado,
  enviarParaCloudinary,
  removerDoCloudinary,
  validarArquivoAnexo,
} from "@/lib/cloudinary";
import { checarRateLimit } from "@/lib/rate-limit";

vi.mock("@/lib/auth", () => ({
  lerSessao: vi.fn(),
  naoAutorizado: () =>
    Response.json(
      { erro: "Acesso não autorizado. Faça login." },
      { status: 401 },
    ),
}));

vi.mock("@/lib/rate-limit", () => ({
  checarRateLimit: vi.fn(async () => true),
  ipCliente: () => "203.0.113.10",
}));

vi.mock("@/lib/audit", () => ({
  registrarAuditoria: vi.fn(async () => {}),
}));

vi.mock("@/lib/csrf", () => ({
  bloqueioCsrf: () => null,
}));

vi.mock("next/cache", () => ({
  revalidateTag: vi.fn(),
}));

vi.mock("@/lib/cloudinary", () => ({
  cloudinaryConfigurado: vi.fn(),
  validarArquivoAnexo: vi.fn(),
  enviarParaCloudinary: vi.fn(),
  removerDoCloudinary: vi.fn(),
}));

vi.mock("@/lib/db", () => ({
  prisma: {
    publicacao: { findUnique: vi.fn() },
    anexo: {
      count: vi.fn(),
      create: vi.fn(),
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

const sessaoAdmin = { id: 1, usuario: "admin", versao: 0 };
const lerSessaoMock = vi.mocked(lerSessao);
const rateMock = vi.mocked(checarRateLimit);
const configMock = vi.mocked(cloudinaryConfigurado);
const validarMock = vi.mocked(validarArquivoAnexo);
const enviarMock = vi.mocked(enviarParaCloudinary);
const removerMock = vi.mocked(removerDoCloudinary);
const publicacaoMock = vi.mocked(prisma.publicacao);
const anexoMock = vi.mocked(prisma.anexo);

const arquivoFake = {
  size: 10,
  name: "doc.pdf",
  arrayBuffer: async () => new ArrayBuffer(10),
};

function requisicaoPost(campos: Record<string, unknown>): Request {
  return {
    headers: new Headers(),
    url: "http://localhost:3000/api/anexos",
    formData: async () => ({
      get: (chave: string) => campos[chave] ?? null,
    }),
  } as unknown as Request;
}

function requisicaoDelete(id: number): Request {
  return {
    headers: new Headers(),
    url: `http://localhost:3000/api/anexos?id=${id}`,
  } as unknown as Request;
}

beforeEach(() => {
  vi.clearAllMocks();
  lerSessaoMock.mockResolvedValue(sessaoAdmin);
  rateMock.mockResolvedValue(true);
  configMock.mockReturnValue(true);
  validarMock.mockReturnValue({
    ok: true,
    arquivo: {
      buffer: Buffer.from("arquivo"),
      tipo: "pdf",
      mime: "application/pdf",
      nomeOriginal: "doc.pdf",
    },
  });
  enviarMock.mockResolvedValue({
    publicId: "ccjv/publicacoes/doc.pdf",
    url: "https://res.cloudinary.com/ccjv/raw/upload/doc.pdf",
  });
  publicacaoMock.findUnique.mockResolvedValue({ id: 1 } as never);
  anexoMock.count.mockResolvedValue(0);
});

describe("POST /api/anexos", () => {
  it("exige sessão admin", async () => {
    lerSessaoMock.mockResolvedValue(null);

    const res = await POST(
      requisicaoPost({ publicacaoId: "1", arquivo: arquivoFake }),
    );

    expect(res.status).toBe(401);
    expect(enviarMock).not.toHaveBeenCalled();
  });

  it("retorna 503 quando o Cloudinary não está configurado", async () => {
    configMock.mockReturnValue(false);

    const res = await POST(
      requisicaoPost({ publicacaoId: "1", arquivo: arquivoFake }),
    );

    expect(res.status).toBe(503);
  });

  it("valida publicação e arquivo", async () => {
    const semArquivo = await POST(requisicaoPost({ publicacaoId: "1" }));
    expect(semArquivo.status).toBe(400);

    const idInvalido = await POST(
      requisicaoPost({ publicacaoId: "abc", arquivo: arquivoFake }),
    );
    expect(idInvalido.status).toBe(400);

    validarMock.mockReturnValue({ ok: false, erro: "Formato não suportado." });
    const formatoInvalido = await POST(
      requisicaoPost({ publicacaoId: "1", arquivo: arquivoFake }),
    );
    expect(formatoInvalido.status).toBe(400);
    expect(enviarMock).not.toHaveBeenCalled();
  });

  it("retorna 404 quando a publicação não existe", async () => {
    publicacaoMock.findUnique.mockResolvedValue(null as never);

    const res = await POST(
      requisicaoPost({ publicacaoId: "1", arquivo: arquivoFake }),
    );

    expect(res.status).toBe(404);
  });

  it("impede ultrapassar o limite de anexos", async () => {
    anexoMock.count.mockResolvedValue(10);

    const res = await POST(
      requisicaoPost({ publicacaoId: "1", arquivo: arquivoFake }),
    );

    expect(res.status).toBe(400);
    expect(enviarMock).not.toHaveBeenCalled();
  });

  it("envia ao Cloudinary e cria o registro do anexo", async () => {
    anexoMock.create.mockResolvedValue({
      id: 10,
      publicacaoId: 1,
      tipo: "pdf",
      nomeOriginal: "doc.pdf",
      publicId: "ccjv/publicacoes/doc.pdf",
      url: "https://res.cloudinary.com/ccjv/raw/upload/doc.pdf",
      mime: "application/pdf",
      tamanho: 8,
      ordem: 0,
    } as never);

    const res = await POST(
      requisicaoPost({ publicacaoId: "1", arquivo: arquivoFake }),
    );

    expect(res.status).toBe(201);
    const body = (await res.json()) as {
      sucesso: boolean;
      anexo: { id: number; tipo: string; nome_original: string };
    };
    expect(body.sucesso).toBe(true);
    expect(body.anexo.id).toBe(10);
    expect(body.anexo.tipo).toBe("pdf");
    expect(body.anexo.nome_original).toBe("doc.pdf");
    expect(enviarMock).toHaveBeenCalledTimes(1);
    expect(anexoMock.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          publicacaoId: 1,
          tipo: "pdf",
          mime: "application/pdf",
        }),
      }),
    );
  });
});

describe("DELETE /api/anexos", () => {
  it("exige sessão admin", async () => {
    lerSessaoMock.mockResolvedValue(null);

    const res = await DELETE(requisicaoDelete(7));

    expect(res.status).toBe(401);
  });

  it("retorna 404 quando o anexo não existe", async () => {
    anexoMock.findUnique.mockResolvedValue(null as never);

    const res = await DELETE(requisicaoDelete(7));

    expect(res.status).toBe(404);
  });

  it("remove o arquivo no Cloudinary e apaga o registro", async () => {
    anexoMock.findUnique.mockResolvedValue({
      id: 7,
      publicacaoId: 1,
      publicId: "ccjv/publicacoes/doc.pdf",
      tipo: "pdf",
    } as never);
    removerMock.mockResolvedValue(true);
    anexoMock.delete.mockResolvedValue({} as never);

    const res = await DELETE(requisicaoDelete(7));

    expect(res.status).toBe(200);
    expect(removerMock).toHaveBeenCalledWith(
      "ccjv/publicacoes/doc.pdf",
      "pdf",
    );
    expect(anexoMock.delete).toHaveBeenCalledWith({ where: { id: 7 } });
  });
});
