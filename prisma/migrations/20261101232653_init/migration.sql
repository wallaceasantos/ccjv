-- CreateEnum
CREATE TYPE "PedidoCategoria" AS ENUM ('pedido', 'agradecimento', 'testemunho');

-- CreateEnum
CREATE TYPE "PedidoStatus" AS ENUM ('pending', 'em_oracao', 'answered', 'archived');

-- CreateEnum
CREATE TYPE "PublicacaoTipo" AS ENUM ('mensagem', 'estudo', 'artigo');

-- CreateEnum
CREATE TYPE "PublicacaoStatus" AS ENUM ('rascunho', 'publicado');

-- CreateTable
CREATE TABLE "usuarios_admin" (
    "id" SERIAL NOT NULL,
    "usuario" VARCHAR(50) NOT NULL,
    "senha" VARCHAR(255) NOT NULL,
    "data_criacao" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "usuarios_admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pedidos" (
    "id" SERIAL NOT NULL,
    "nome" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255),
    "telefone" VARCHAR(20),
    "categoria" "PedidoCategoria" NOT NULL,
    "tema" VARCHAR(100),
    "oracao" TEXT NOT NULL,
    "status" "PedidoStatus" DEFAULT 'pending',
    "lido" BOOLEAN NOT NULL DEFAULT false,
    "lgpd" BOOLEAN DEFAULT true,
    "data" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pedidos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" SERIAL NOT NULL,
    "usuario" VARCHAR(50),
    "acao" VARCHAR(100),
    "detalhes" TEXT,
    "ip" VARCHAR(45),
    "data_hora" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "publicacoes" (
    "id" SERIAL NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "tipo" "PublicacaoTipo" NOT NULL DEFAULT 'artigo',
    "titulo" VARCHAR(255) NOT NULL,
    "categoria" VARCHAR(100),
    "autor" VARCHAR(100),
    "resumo" TEXT,
    "conteudo" TEXT,
    "imagem_capa" VARCHAR(500),
    "video_url" VARCHAR(500),
    "destaque" BOOLEAN NOT NULL DEFAULT false,
    "status" "PublicacaoStatus" NOT NULL DEFAULT 'rascunho',
    "visualizacoes" INTEGER NOT NULL DEFAULT 0,
    "data_publicacao" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "publicacoes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "configuracoes" (
    "chave" VARCHAR(100) NOT NULL,
    "valor" TEXT,

    CONSTRAINT "configuracoes_pkey" PRIMARY KEY ("chave")
);

-- CreateTable
CREATE TABLE "rate_limits" (
    "chave" VARCHAR(191) NOT NULL,
    "contagem" INTEGER NOT NULL DEFAULT 0,
    "expira_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "rate_limits_pkey" PRIMARY KEY ("chave")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_admin_usuario_key" ON "usuarios_admin"("usuario");

-- CreateIndex
CREATE INDEX "pedidos_data_idx" ON "pedidos"("data");

-- CreateIndex
CREATE INDEX "pedidos_categoria_idx" ON "pedidos"("categoria");

-- CreateIndex
CREATE INDEX "pedidos_tema_idx" ON "pedidos"("tema");

-- CreateIndex
CREATE INDEX "pedidos_status_idx" ON "pedidos"("status");

-- CreateIndex
CREATE INDEX "pedidos_lido_idx" ON "pedidos"("lido");

-- CreateIndex
CREATE INDEX "audit_logs_usuario_idx" ON "audit_logs"("usuario");

-- CreateIndex
CREATE INDEX "audit_logs_data_hora_idx" ON "audit_logs"("data_hora");

-- CreateIndex
CREATE UNIQUE INDEX "publicacoes_slug_key" ON "publicacoes"("slug");

-- CreateIndex
CREATE INDEX "publicacoes_slug_idx" ON "publicacoes"("slug");

-- CreateIndex
CREATE INDEX "publicacoes_status_idx" ON "publicacoes"("status");

-- CreateIndex
CREATE INDEX "publicacoes_tipo_idx" ON "publicacoes"("tipo");

-- CreateIndex
CREATE INDEX "publicacoes_destaque_idx" ON "publicacoes"("destaque");

-- CreateIndex
CREATE INDEX "publicacoes_data_publicacao_idx" ON "publicacoes"("data_publicacao");
