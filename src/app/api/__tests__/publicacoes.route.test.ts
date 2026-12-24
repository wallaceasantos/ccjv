import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST, PUT } from "@/app/api/publicacoes/route";
import { lerSessao } from "@/lib/auth";
import { prisma } from "@/lib/db";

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

vi.mock("next/cache", () => ({
  revalidateTag: vi.fn(),
}));

vi.mock("@/lib/cloudinary", () => ({
  removerDoCloudinary: vi.fn(async () => true),
}));

vi.mock("@/lib/db", () => ({
  prisma: {
    publicacao: {
      findMany: vi.fn(),
      findFirst: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

const sessaoAdmin = { id: 1, usuario: "admin", versao: 0 };
const lerSessaoMock = vi.mocked(lerSessao);
const publicacaoMock = vi.mocked(prisma.publicacao);

function req(
  url: string,
  init?: {
    method?: string;
    body?: Record<string, unknown>;
    origin?: string;
  },
) {
  const headers: Record<string, string> = { host: "localhost:3000" };
  if (init?.origin) headers.origin = init.origin;
  if (init?.body) headers["content-type"] = "application/json";

  return new Request(url, {
    method: init?.method ?? "GET",
    headers,
    body: init?.body ? JSON.stringify(init.body) : undefined,
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  publicacaoMock.findMany.mockResolvedValue([] as never);
  publicacaoMock.findFirst.mockResolvedValue(null as never);
});

describe("API de publicações — admin", () => {
  it("exige sessão ao pedir a listagem completa (admin=1)", async () => {
    lerSessaoMock.mockResolvedValue(null);

    const res = await GET(req("http://localhost:3000/api/publicacoes?admin=1"));

    expect(res.status).toBe(401);
    expect(publicacaoMock.findMany).not.toHaveBeenCalled();
  });

  it("retorna 400 para id inválido", async () => {
    lerSessaoMock.mockResolvedValue(sessaoAdmin);

    const res = await GET(req("http://localhost:3000/api/publicacoes?id=abc"));

    expect(res.status).toBe(400);
  });

  it("lista rascunhos quando o admin está logado", async () => {
    lerSessaoMock.mockResolvedValue(sessaoAdmin);

    const res = await GET(req("http://localhost:3000/api/publicacoes?admin=1"));

    expect(res.status).toBe(200);
    expect(publicacaoMock.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: {} }),
    );
  });

  it("bloqueia POST com Origin de outro domínio", async () => {
    lerSessaoMock.mockResolvedValue(sessaoAdmin);

    const res = await POST(
      req("http://localhost:3000/api/publicacoes", {
        method: "POST",
        origin: "https://evil.com",
        body: { titulo: "Título", conteudo: "Conteúdo" },
      }),
    );

    expect(res.status).toBe(403);
    expect(publicacaoMock.create).not.toHaveBeenCalled();
  });

  it("rejeita URL de capa que não seja HTTPS ou caminho local", async () => {
    lerSessaoMock.mockResolvedValue(sessaoAdmin);

    const res = await POST(
      req("http://localhost:3000/api/publicacoes", {
        method: "POST",
        origin: "http://localhost:3000",
        body: {
          titulo: "Título",
          conteudo: "Conteúdo",
          imagem_capa: "http://example.com/capa.jpg",
        },
      }),
    );

    expect(res.status).toBe(400);
    const body = (await res.json()) as { erro: string };
    expect(body.erro).toMatch(/inválida/i);
    expect(publicacaoMock.create).not.toHaveBeenCalled();
  });

  it("cria publicação com slug gerado a partir do título", async () => {
    lerSessaoMock.mockResolvedValue(sessaoAdmin);
    publicacaoMock.create.mockResolvedValue({ id: 7, slug: "meu-titulo" } as never);

    const res = await POST(
      req("http://localhost:3000/api/publicacoes", {
        method: "POST",
        origin: "http://localhost:3000",
        body: { titulo: "Meu título", conteudo: "Conteúdo", status: "publicado" },
      }),
    );

    expect(res.status).toBe(201);
    expect(publicacaoMock.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ slug: "meu-titulo", status: "publicado" }),
      }),
    );
  });

  it("preserva o slug ao editar uma publicação", async () => {
    lerSessaoMock.mockResolvedValue(sessaoAdmin);
    publicacaoMock.update.mockResolvedValue({ id: 7 } as never);

    const res = await PUT(
      req("http://localhost:3000/api/publicacoes?id=7", {
        method: "PUT",
        origin: "http://localhost:3000",
        body: { titulo: "Novo título", conteudo: "Conteúdo atualizado" },
      }),
    );

    expect(res.status).toBe(200);
    const chamada = publicacaoMock.update.mock.calls[0]?.[0];
    const dados = chamada?.data as Record<string, unknown> | undefined;
    expect(dados?.slug).toBeUndefined();
  });
});
