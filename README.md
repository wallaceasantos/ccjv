# ⛪ Jesus Vitória Connect

> Sistema oficial da Comunidade Cristã Jesus é a Vitória - Manaus/AM

[![Status do Projeto](https://img.shields.io/badge/status-produção-success)]()
[![Versão](https://img.shields.io/badge/versão-1.0.0-blue)]()
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs)]()
[![React](https://img.shields.io/badge/React-19.1-61dafb?logo=react)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178c6?logo=typescript)]()
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma)]()

---

## 📖 Sobre o Projeto

O **Jesus Vitória Connect** é a plataforma digital da Comunidade Cristã Jesus é a Vitória, localizada em Manaus - AM. O sistema permite:

- 📝 **Pedidos de Oração** - Envio online de pedidos
- 📺 **Transmissões Ao Vivo** - Integração com YouTube Live
- 📅 **Agenda de Cultos** - Calendário de atividades
- 📚 **Conteúdos** - Mensagens, estudos e artigos
- 📊 **Painel Administrativo** - Gestão de pedidos, publicações e relatórios
- 📧 **Relatórios** - Envio por e-mail e Telegram

---

## 🌐 Links Oficiais

| Serviço | URL |
|---------|-----|
| **Site** | https://ccjv.up.railway.app |
| **Facebook** | https://www.facebook.com/ccjv.oficial/ |
| **Instagram** | https://www.instagram.com/ccjv.oficial/ |
| **YouTube** | https://www.youtube.com/@igrejacomunidadecristajesu8991 |

---

## 🏗️ Arquitetura

Aplicação **full-stack em Next.js**: UI no App Router e API em Route Handlers, com
Prisma acessando o PostgreSQL. Um único serviço, um único deploy.

```
┌─────────────────────────────────────────────────────────────┐
│                    JESUS VITÓRIA CONNECT                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  FRONTEND (Next.js 15 + React 19 + TypeScript)              │
│  ├── App Router + Server Components                         │
│  ├── Componentes Reutilizáveis (shadcn/ui)                  │
│  ├── Services Layer (API abstraction)                       │
│  ├── Variáveis de Ambiente (.env)                           │
│  └── Acessibilidade (VLibras, ARIA)                         │
│                                                             │
│  BACKEND (Next.js Route Handlers + TypeScript)              │
│  ├── API REST em app/api/**/route.ts                        │
│  ├── Prisma ORM (PostgreSQL) com tipos gerados              │
│  ├── Autenticação por cookie assinado (JWT HttpOnly)        │
│  ├── Rate Limiting persistido no banco                      │
│  └── Auditoria de Ações                                     │
│                                                             │
│  BANCO DE DADOS (PostgreSQL)                                │
│  ├── Tabela: pedidos                                        │
│  ├── Tabela: publicacoes                                    │
│  ├── Tabela: usuarios_admin                                 │
│  ├── Tabela: configuracoes                                  │
│  ├── Tabela: audit_logs                                     │
│  └── Tabela: rate_limits                                    │
│                                                             │
│  INTEGRAÇÕES                                                │
│  ├── Telegram Bot (notificações)                            │
│  ├── SMTP (e-mails)                                         │
│  └── YouTube API (live status)                              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Pré-requisitos

- Node.js 20+
- Docker (para o PostgreSQL local) **ou** um PostgreSQL já instalado

### Desenvolvimento Local

```bash
# 1. Clonar repositório
git clone <URL_DO_REPOSITORIO>
cd jesus-vitoria-connect

# 2. Instalar dependências
npm install

# 3. Subir o PostgreSQL local (porta 5433)
docker compose up -d

# 4. Configurar variáveis de ambiente
cp .env.example .env.local
# Preencha DATABASE_URL, AUTH_SECRET e as integrações (SMTP, Telegram)

# 5. Aplicar as migrations
npm run db:migrate

# 6. Criar o usuário admin
ADMIN_PASSWORD="SuaSenhaForte123" npm run db:seed

# 7. Iniciar o projeto
npm run dev

# 8. Acessar http://localhost:3000
```

> O Postgres do Docker usa a porta **5433** para não conflitar com uma instalação
> nativa na 5432. Para apontar para um banco já existente, ajuste `DATABASE_URL`.

### Build de Produção

```bash
npm run build
npm start
```

> O `npm start` executa `prisma migrate deploy` automaticamente (script `prestart`)
> antes de iniciar o Next.js. Deploy completo (Next.js + PostgreSQL) no Railway:
> veja [RAILWAY.md](./RAILWAY.md).

---

## 📁 Estrutura do Projeto

```
jesus-vitoria-connect/
├── prisma/
│   ├── schema.prisma          # Modelos (fonte de verdade do banco)
│   ├── migrations/            # Histórico de migrations
│   └── seed.mjs               # Cria/atualiza o admin
│
├── src/
│   ├── app/                   # App Router
│   │   ├── api/               # Route Handlers (backend)
│   │   │   ├── auth/          # login, logout, session
│   │   │   ├── pedidos/
│   │   │   ├── publicacoes/
│   │   │   ├── configuracoes/
│   │   │   ├── relatorios/    # email, telegram
│   │   │   ├── live/
│   │   │   └── cron/          # limpeza
│   │   ├── admin/             # Área protegida
│   │   ├── conteudo/[slug]/   # Conteúdo com ISR
│   │   ├── layout.tsx         # Layout raiz + metadados
│   │   └── page.tsx           # Home
│   │
│   ├── components/            # ui/ (shadcn), layout/, comuns
│   ├── lib/                   # db, auth, rate-limit, notificacoes, api, config
│   ├── services/              # Camada de acesso do frontend
│   └── tests/                 # Setup do Vitest
│
├── public/
│   └── images/                # Imagens estáticas
│
├── scripts/                   # Ícones PWA e otimização de imagens
├── database/README.md         # Notas sobre migrations
├── docker-compose.yml         # PostgreSQL de desenvolvimento
└── RAILWAY.md                 # Guia de deploy
```

---

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev                 # Servidor de desenvolvimento

# Build e execução
npm run build               # Build de produção
npm start                   # Executa o build

# Qualidade
npm run lint                # ESLint
npm run test                # Vitest (uma execução)
npm run test:watch          # Vitest em watch
npm run test:coverage       # Coverage

# Banco de dados
npm run db:migrate          # Cria/aplica migrations (dev)
npm run db:deploy           # Aplica migrations (produção)
npm run db:push             # Sincroniza schema sem migration
npm run db:pull             # Gera schema a partir do banco
npm run db:seed             # Cria/atualiza admin (usa ADMIN_PASSWORD)
npm run db:studio           # Prisma Studio

# Utilidades
npm run generate:pwa-icons  # Gera ícones do PWA
npm run optimize:images     # Otimiza imagens de public/images
npm run optimize:leaders    # Otimiza fotos dos líderes
```

---

## 🗄️ Banco de Dados

O schema é definido em `prisma/schema.prisma` e versionado em `prisma/migrations/`.
Principais modelos:

| Modelo | Tabela | Descrição |
|---|---|---|
| `Pedido` | `pedidos` | Pedidos de oração, agradecimentos e testemunhos |
| `Publicacao` | `publicacoes` | Mensagens, estudos e artigos |
| `UsuarioAdmin` | `usuarios_admin` | Usuários do painel |
| `Configuracao` | `configuracoes` | Telegram e e-mail de relatórios |
| `AuditLog` | `audit_logs` | Registro de ações |
| `RateLimit` | `rate_limits` | Contadores de rate limiting |

Para alterar o schema:

```bash
# 1. Edite prisma/schema.prisma
# 2. Crie a migration
npm run db:migrate -- --name nome_da_alteracao
# 3. Em produção
npm run db:deploy
```

---

## 🔌 API

| Método | Rota | Acesso |
|---|---|---|
| `POST` | `/api/auth/login` | público (rate limit 5/15min) |
| `POST` | `/api/auth/logout` | público |
| `GET` | `/api/auth/session` | público → `{ logado: boolean }` |
| `POST` | `/api/auth/senha` | admin (troca de senha, revoga outras sessões) |
| `GET` | `/api/pedidos` | admin |
| `POST` | `/api/pedidos` | público (rate limit 10/h) |
| `POST` | `/api/pedidos?acao=marcar_lido` | admin |
| `POST` | `/api/pedidos?acao=marcar_status` | admin |
| `POST` | `/api/pedidos?acao=marcar_todas_lidas` | admin |
| `DELETE` | `/api/pedidos?id=` | admin |
| `GET` | `/api/publicacoes` | público (`?slug=`, `?tipo=`, `?categoria=`, `?busca=`) |
| `GET` | `/api/publicacoes?id=` | admin |
| `POST`/`PUT`/`DELETE` | `/api/publicacoes` | admin |
| `POST` | `/api/anexos` | admin (upload de imagem/PDF via Cloudinary) |
| `DELETE` | `/api/anexos?id=` | admin (remove anexo e arquivo no Cloudinary) |
| `GET`/`POST` | `/api/configuracoes` | admin |
| `GET` | `/api/live` | público → `{ isLive, embedUrl }` |
| `POST` | `/api/relatorios/email` | admin |
| `POST` | `/api/relatorios/telegram` | admin |
| `GET`/`POST` | `/api/cron/limpeza` | header `Authorization: Bearer $CRON_SECRET` |

---

## 🔐 Segurança

- ✅ Sessão em cookie assinado (JWT HS256) `HttpOnly`, `Secure` em produção e `SameSite=Lax`
- ✅ Senhas com hash **bcrypt**
- ✅ Rate limiting atômico persistido no banco (login, pedidos, ações administrativas)
- ✅ IP do cliente extraído da cadeia de proxies confiáveis (`TRUSTED_PROXY_HOPS`)
- ✅ Validação e sanitização de entrada nas rotas
- ✅ Escape de HTML em e-mails e mensagens do Telegram
- ✅ Credenciais apenas via variáveis de ambiente
- ✅ Rota de cron protegida por token no header `Authorization`
- ✅ `/admin/*` verificado no servidor antes de renderizar
- ✅ Auditoria de ações administrativas (login/logout, pedidos, publicações e configurações)
- ✅ PWA não cacheia `/api/*` nem `/admin*` (NetworkOnly) e limpa caches antigos na ativação do service worker
- ✅ `robots.txt` bloqueando `/admin` e `/login`

---

## ♿ Acessibilidade e PWA

- VLibras integrado (Libras)
- Skip link para o conteúdo principal
- Componentes ARIA (Radix UI)
- PWA instalável (`/manifest.webmanifest` + service worker)

---

## 🐛 Solução de Problemas

**Login funciona mas a sessão não persiste**
Em `next start` local sobre HTTP o cookie é `Secure` e o navegador o descarta.
Use `npm run dev` localmente; em produção (HTTPS) funciona normalmente.

**Erro de conexão com o banco**
Confira `DATABASE_URL` e rode `npm run db:migrate`.

**E-mails não saem**
Configure `SMTP_HOST`/`SMTP_PORT`/`SMTP_USER`/`SMTP_PASS`. Sem SMTP, o envio é
ignorado com aviso no log (o Telegram continua funcionando).

**Live não aparece**
Defina `YOUTUBE_CHANNEL_ID` (formato `UC...`) e `YOUTUBE_API_KEY`, ou use
`LIVE_MANUAL=true` para forçar online.

---

## 📍 Endereço

Avenida Tarumã, 1670, Praça 14 de Janeiro, Manaus - AM

---

## 📄 Licença

Copyright © 2026 Comunidade Cristã Jesus é a Vitória. Todos os direitos reservados.

---

## 🎉 Contribuidores

Desenvolvido com ❤️ para a Comunidade Cristã Jesus é a Vitória.
