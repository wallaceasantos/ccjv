# Banco de dados

O schema é gerenciado pelo **Prisma** — a fonte de verdade é `prisma/schema.prisma`
e as migrations em `prisma/migrations/`.

```bash
# Desenvolvimento (aplica migrations pendentes e cria novas)
npm run db:migrate

# Produção (apenas aplica migrations existentes)
npm run db:deploy

# Criar/atualizar admin
ADMIN_PASSWORD="senha" npm run db:seed
```

## Local

O Postgres de desenvolvimento roda via Docker (`docker-compose.yml`), na porta
**5433** para não conflitar com uma instalação nativa na 5432:

```bash
docker compose up -d
```

## Produção (Railway)

Use o plugin PostgreSQL e a variável `DATABASE_URL` fornecida pelo serviço.
Rode `npm run db:deploy` no deploy (ou uma vez via `railway run`).
