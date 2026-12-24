# Deploy no Railway

Arquitetura: **um único serviço Next.js** + **PostgreSQL**. O backend (auth, CRUD,
rate limit, notificações e cron) roda em Route Handlers dentro do próprio app.

```
Internet ──► [web: Next.js 15 + Prisma] ──► [postgres]
```

Não há container PHP, proxy `/api`, CORS nem `SameSite=None`: tudo é same-origin.

O deploy é configurado por `railway.json` e `.nvmrc`/`package.json` (Node 22):

- **Build:** Nixpacks instala com `npm ci` (o `postinstall` roda `prisma generate`) e executa `npm run build`.
- **Start:** `npm start` dispara o `prestart` (`prisma migrate deploy`) e sobe o `next start` na porta injetada pelo Railway.
- **Healthcheck:** `GET /api/auth/session`.
- **Restart:** automático em falha (até 5 tentativas).

## 1. Serviços

| Serviço | Origem | Configuração |
|---|---|---|
| `web` | este repositório | Nixpacks (detecta Next.js). Usa `railway.json` |
| `postgres` | plugin Railway | versão 17 recomendada |

## 2. Variáveis de ambiente (`web`)

```env
NEXT_PUBLIC_API_URL=/api
NEXT_PUBLIC_SITE_URL=https://ccjv.up.railway.app
NEXT_PUBLIC_YOUTUBE_CHANNEL=@igrejacomunidadecristajesu8991
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-7R1T8R16RM

# Fornecido pelo plugin PostgreSQL do Railway
DATABASE_URL=${{postgres.DATABASE_URL}}

# Sessão do admin (openssl rand -hex 32)
AUTH_SECRET=troque-este-valor

# Quantidade de proxies confiáveis à frente da aplicação (Railway = 1)
TRUSTED_PROXY_HOPS=1

# E-mail — Railway bloqueia a porta 25; use 587 (ou 465 com secure)
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
EMAIL_FROM=no-reply@ccjv.com.br
EMAIL_RELATORIO=contato@ccjv.com.br

# Telegram (opcional; pode ser configurado pelo painel admin)
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=

# YouTube Live (opcional; YOUTUBE_CHANNEL_ID precisa ser "UC...")
YOUTUBE_CHANNEL_ID=
YOUTUBE_API_KEY=
LIVE_MANUAL=false

# Cloudinary — armazenamento de imagens e PDFs dos conteúdos
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Protege /api/cron/limpeza
CRON_SECRET=
```

> `NEXT_PUBLIC_*` é embutido em **build time**. Se mudar esses valores, faça redeploy.
> `PORT` é fornecido automaticamente pelo Railway. O `AUTH_SECRET` deve ser forte e
> diferente do valor de desenvolvimento (em produção a aplicação recusa chave ausente).

## 3. Banco de dados

As migrations ficam em `prisma/migrations/` e são aplicadas automaticamente no
`prestart` do `npm start` (o script executa `prisma migrate deploy` antes de
subir o Next.js). Se preferir aplicá-las manualmente:

```bash
railway run npm run db:deploy
```

Crie o usuário admin:

```bash
railway run env ADMIN_USER="admin" ADMIN_PASSWORD="SuaSenhaForte123" npm run db:seed
```

> Rode o seed apenas uma vez (ou quando quiser redefinir a senha pelo terminal).
> Depois do primeiro login, a senha pode ser alterada em **Painel → Configurações →
> Segurança** (`/admin/configuracoes`). A troca de senha encerra as outras sessões.

## 4. Cron de limpeza

Crie um serviço **Cron** no Railway apontando para:

```
GET https://SEU_DOMINIO/api/cron/limpeza
Header: Authorization: Bearer $CRON_SECRET
```

Retenção: 60 dias para pedidos/agradecimentos e 90 dias para testemunhos.
Defina `CRON_SECRET` com um valor aleatório (ex.: `openssl rand -hex 32`).

## 5. Cloudinary (anexos dos conteúdos)

As imagens da galeria e os PDFs das publicações são enviados pelo servidor admin
para o Cloudinary (pasta `ccjv/publicacoes`) — nada é salvo no banco nem no Git.

1. Crie uma conta em [cloudinary.com](https://cloudinary.com) e copie em Dashboard:
   `Cloud Name`, `API Key` e `API Secret`.
2. Defina no serviço `web` do Railway: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`
   e `CLOUDINARY_API_SECRET` (também no `.env.local` em desenvolvimento).
3. Em **Settings → Security**, habilite a entrega de PDFs/ZIPs (`Allow delivery of
   PDF and ZIP files`) se for anexar PDFs.
4. Faça redeploy. O upload fica disponível no formulário de publicação do painel
   (`/admin/publicacoes` → editar uma publicação salva → Anexos).

## 6. Domínio e PWA

1. Aponte o domínio para o serviço `web`.
2. Atualize `NEXT_PUBLIC_SITE_URL` e faça redeploy (sitemap/robots/metadados usam essa URL).
3. `manifest` em `/manifest.webmanifest`; service worker em `/sw.js`.

## 7. Checklist pós-deploy

- [ ] Deploy concluiu com as migrations aplicadas nos logs (`prisma migrate deploy`)
- [ ] `https://SEU_DOMINIO/` responde 200 com conteúdo no HTML (SSR)
- [ ] Healthcheck `GET /api/auth/session` retorna 200
- [ ] `/robots.txt` e `/sitemap.xml` respondem 200
- [ ] `/login` autentica e o cookie `ccjv_session` aparece no navegador
- [ ] `/admin/pedidos` lista os pedidos (Prisma conectado)
- [ ] `POST /api/pedidos` cria pedido e dispara Telegram/e-mail
- [ ] `/api/live` responde com `isLive`
- [ ] `AUTH_SECRET` e `CRON_SECRET` definidos com valores fortes
- [ ] `TRUSTED_PROXY_HOPS=1` configurado
- [ ] `CLOUDINARY_*` configurados e upload de imagem/PDF funcionando no admin

## Desenvolvimento local

```bash
docker compose up -d          # PostgreSQL 17 na porta 5433
cp .env.example .env.local    # preencha DATABASE_URL e AUTH_SECRET
npm run db:migrate            # aplica/cria migrations
ADMIN_PASSWORD="senha" npm run db:seed
npm run dev                   # http://localhost:3000
```
