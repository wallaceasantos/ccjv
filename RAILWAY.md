# Deploy no Railway

Arquitetura: **um único serviço Next.js** + **PostgreSQL**. O backend (auth, CRUD,
rate limit, notificações e cron) roda em Route Handlers dentro do próprio app.

```
Internet ──► [web: Next.js 15 + Prisma] ──► [postgres]
```

Não há container PHP, proxy `/api`, CORS nem `SameSite=None`: tudo é same-origin.

## 1. Serviços

| Serviço | Origem | Configuração |
|---|---|---|
| `web` | este repositório | Nixpacks (detecta Next.js). Build `npm ci && npm run build`, start `npm start` |
| `postgres` | plugin Railway | versão 17 recomendada |

## 2. Variáveis de ambiente (`web`)

```env
NEXT_PUBLIC_API_URL=/api
NEXT_PUBLIC_SITE_URL=https://seu-dominio.com.br
NEXT_PUBLIC_YOUTUBE_CHANNEL=@igrejacomunidadecristajesu8991
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-7R1T8R16RM

# Fornecido pelo plugin PostgreSQL do Railway
DATABASE_URL=${{postgres.DATABASE_URL}}

# Sessão do admin (openssl rand -hex 32)
AUTH_SECRET=troque-este-valor

# E-mail — Railway bloqueia a porta 25; use 587 (ou 465 com secure)
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
EMAIL_FROM=no-reply@ccjv.com.br
EMAIL_RELATORIO=

# Telegram (opcional; pode ser configurado pelo painel admin)
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=

# YouTube Live (opcional; YOUTUBE_CHANNEL_ID precisa ser "UC...")
YOUTUBE_CHANNEL_ID=
YOUTUBE_API_KEY=
LIVE_MANUAL=false

# Protege /api/cron/limpeza
CRON_SECRET=
```

> `NEXT_PUBLIC_*` é embutido em **build time**. Se mudar esses valores, faça redeploy.

## 3. Banco de dados

As migrations ficam em `prisma/migrations/` e são aplicadas automaticamente no
`prestart` do `npm start` (o script executa `prisma migrate deploy` antes de
subir o Next.js). Se preferir aplicá-las manualmente:

```bash
railway run npm run db:deploy
```

Crie o usuário admin:

```bash
railway run env ADMIN_PASSWORD="SuaSenhaForte123" npm run db:seed
```

## 4. Cron de limpeza

Crie um serviço **Cron** no Railway apontando para:

```
GET https://SEU_DOMINIO/api/cron/limpeza
Header: Authorization: Bearer $CRON_SECRET
```

Retenção: 60 dias para pedidos/agradecimentos e 90 dias para testemunhos.

## 5. Domínio e PWA

1. Aponte o domínio para o serviço `web`.
2. Atualize `NEXT_PUBLIC_SITE_URL` e faça redeploy (sitemap/robots/metadados usam essa URL).
3. `manifest` em `/manifest.webmanifest`; service worker em `/sw.js`.

## 6. Checklist pós-deploy

- [ ] `https://SEU_DOMINIO/` responde 200 com conteúdo no HTML (SSR)
- [ ] `/robots.txt` e `/sitemap.xml` respondem 200
- [ ] `/login` autentica e o cookie `ccjv_session` aparece no navegador
- [ ] `/admin/pedidos` lista os pedidos (Prisma conectado)
- [ ] `POST /api/pedidos` cria pedido e dispara Telegram/e-mail
- [ ] `/api/live` responde com `isLive`

## Desenvolvimento local

```bash
docker compose up -d          # PostgreSQL 17 na porta 5433
cp .env.example .env.local    # preencha DATABASE_URL e AUTH_SECRET
npm run db:migrate            # aplica/cria migrations
ADMIN_PASSWORD="senha" npm run db:seed
npm run dev                   # http://localhost:3000
```
