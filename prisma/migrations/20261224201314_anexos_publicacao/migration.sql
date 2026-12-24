-- CreateEnum
CREATE TYPE "AnexoTipo" AS ENUM ('imagem', 'pdf');

-- CreateTable
CREATE TABLE "anexos" (
    "id" SERIAL NOT NULL,
    "publicacao_id" INTEGER NOT NULL,
    "tipo" "AnexoTipo" NOT NULL,
    "nome_original" VARCHAR(255) NOT NULL,
    "public_id" VARCHAR(500) NOT NULL,
    "url" VARCHAR(1000) NOT NULL,
    "mime" VARCHAR(100) NOT NULL,
    "tamanho" INTEGER NOT NULL,
    "ordem" INTEGER NOT NULL DEFAULT 0,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "anexos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "anexos_public_id_key" ON "anexos"("public_id");

-- CreateIndex
CREATE INDEX "anexos_publicacao_id_idx" ON "anexos"("publicacao_id");

-- AddForeignKey
ALTER TABLE "anexos" ADD CONSTRAINT "anexos_publicacao_id_fkey" FOREIGN KEY ("publicacao_id") REFERENCES "publicacoes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
