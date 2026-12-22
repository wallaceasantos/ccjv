/**
 * Cria/atualiza o usuário administrador.
 *
 * Uso: ADMIN_PASSWORD="SuaSenhaForte" npm run db:seed
 *      (opcional) ADMIN_USER=outroUsuario
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const usuario = process.env.ADMIN_USER ?? "admin";
const senha = process.env.ADMIN_PASSWORD;

if (!senha) {
  console.error('Defina a senha: ADMIN_PASSWORD="SuaSenhaForte" npm run db:seed');
  process.exit(1);
}

const prisma = new PrismaClient();

try {
  const hash = await bcrypt.hash(senha, 10);

  await prisma.usuarioAdmin.upsert({
    where: { usuario },
    create: { usuario, senha: hash },
    update: { senha: hash },
  });

  console.log(`Administrador "${usuario}" pronto.`);
} catch (error) {
  console.error("Falha ao criar o administrador:", error);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}
