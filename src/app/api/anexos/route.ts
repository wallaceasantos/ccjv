import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { lerSessao, naoAutorizado } from "@/lib/auth";
import { checarRateLimit, ipCliente } from "@/lib/rate-limit";
import { registrarAuditoria } from "@/lib/audit";
import { bloqueioCsrf } from "@/lib/csrf";
import {
  ANEXO_MAX_POR_PUBLICACAO,
  type AnexoTipo,
} from "@/lib/anexos";
import {
  cloudinaryConfigurado,
  enviarParaCloudinary,
  removerDoCloudinary,
  validarArquivoAnexo,
} from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

function serializarAnexo(anexo: {
  id: number;
  tipo: AnexoTipo;
  nomeOriginal: string;
  url: string;
  mime: string;
  tamanho: number;
  ordem: number;
}) {
  return {
    id: anexo.id,
    tipo: anexo.tipo,
    nome_original: anexo.nomeOriginal,
    url: anexo.url,
    mime: anexo.mime,
    tamanho: anexo.tamanho,
    ordem: anexo.ordem,
  };
}

export async function POST(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  const ip = ipCliente(request);

  if (!(await checarRateLimit(`anexos_admin_${sessao.id}`, 30, 60))) {
    return NextResponse.json(
      { erro: "Muitos envios. Aguarde um instante e tente novamente." },
      { status: 429 },
    );
  }

  if (!cloudinaryConfigurado()) {
    return NextResponse.json(
      {
        erro:
          "Upload indisponível: configure CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY e CLOUDINARY_API_SECRET.",
      },
      { status: 503 },
    );
  }

  let form: FormData;

  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  const publicacaoId = Number(form.get("publicacaoId"));
  if (!Number.isInteger(publicacaoId) || publicacaoId <= 0) {
    return NextResponse.json(
      { erro: "Publicação inválida." },
      { status: 400 },
    );
  }

  const arquivoForm = form.get("arquivo");
  if (
    !arquivoForm ||
    typeof arquivoForm === "string" ||
    typeof (arquivoForm as Blob).arrayBuffer !== "function"
  ) {
    return NextResponse.json(
      { erro: "Nenhum arquivo enviado." },
      { status: 400 },
    );
  }

  const arquivo = arquivoForm as File;

  if (arquivo.size <= 0) {
    return NextResponse.json({ erro: "Arquivo vazio." }, { status: 400 });
  }

  const buffer = Buffer.from(await arquivo.arrayBuffer());
  const validacao = validarArquivoAnexo({ buffer, nome: arquivo.name });
  if (!validacao.ok) {
    return NextResponse.json({ erro: validacao.erro }, { status: 400 });
  }

  const publicacao = await prisma.publicacao.findUnique({
    where: { id: publicacaoId },
    select: { id: true },
  });

  if (!publicacao) {
    return NextResponse.json(
      { erro: "Publicação não encontrada." },
      { status: 404 },
    );
  }

  const existentes = await prisma.anexo.count({ where: { publicacaoId } });
  if (existentes >= ANEXO_MAX_POR_PUBLICACAO) {
    return NextResponse.json(
      {
        erro: `Limite de ${ANEXO_MAX_POR_PUBLICACAO} anexos por publicação atingido.`,
      },
      { status: 400 },
    );
  }

  let enviado: { publicId: string; url: string };

  try {
    enviado = await enviarParaCloudinary(validacao.arquivo);
  } catch (error) {
    console.error("Erro no upload para o Cloudinary:", error);
    return NextResponse.json(
      { erro: "Falha ao enviar o arquivo para o armazenamento." },
      { status: 502 },
    );
  }

  try {
    const anexo = await prisma.anexo.create({
      data: {
        publicacaoId,
        tipo: validacao.arquivo.tipo,
        nomeOriginal: validacao.arquivo.nomeOriginal,
        publicId: enviado.publicId,
        url: enviado.url,
        mime: validacao.arquivo.mime,
        tamanho: buffer.length,
        ordem: existentes,
      },
    });

    revalidateTag("publicacoes");

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "publicacao_anexo_adicionar",
      detalhes: `Publicação #${publicacaoId}: anexo #${anexo.id} (${validacao.arquivo.tipo}) adicionado.`,
      ip,
    });

    return NextResponse.json(
      { sucesso: true, anexo: serializarAnexo(anexo) },
      { status: 201 },
    );
  } catch (error) {
    await Promise.allSettled([
      removerDoCloudinary(enviado.publicId, validacao.arquivo.tipo),
    ]);

    console.error("Erro ao salvar anexo:", error);
    return NextResponse.json(
      { erro: "Erro ao salvar o anexo." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const csrf = bloqueioCsrf(request);
  if (csrf) return csrf;

  const sessao = await lerSessao();
  if (!sessao) return naoAutorizado();

  const ip = ipCliente(request);

  if (!(await checarRateLimit(`anexos_admin_${sessao.id}`, 30, 60))) {
    return NextResponse.json(
      { erro: "Muitas ações. Aguarde um instante e tente novamente." },
      { status: 429 },
    );
  }

  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ erro: "ID inválido." }, { status: 400 });
  }

  try {
    const anexo = await prisma.anexo.findUnique({ where: { id } });

    if (!anexo) {
      return NextResponse.json(
        { erro: "Anexo não encontrado." },
        { status: 404 },
      );
    }

    const removido = await removerDoCloudinary(
      anexo.publicId,
      anexo.tipo === "pdf" ? "pdf" : "imagem",
    );

    if (!removido && cloudinaryConfigurado()) {
      console.warn(
        `Não foi possível remover o anexo #${id} do Cloudinary; registro será removido mesmo assim.`,
      );
    }

    await prisma.anexo.delete({ where: { id } });
    revalidateTag("publicacoes");

    await registrarAuditoria({
      usuario: sessao.usuario,
      acao: "publicacao_anexo_remover",
      detalhes: `Publicação #${anexo.publicacaoId}: anexo #${id} removido.`,
      ip,
    });

    return NextResponse.json({ sucesso: true, mensagem: "Anexo removido." });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return NextResponse.json(
        { erro: "Anexo não encontrado." },
        { status: 404 },
      );
    }

    console.error("Erro ao remover anexo:", error);
    return NextResponse.json(
      { erro: "Erro ao remover anexo." },
      { status: 500 },
    );
  }
}
