# Upload Server (API)

> `AGENTS.md` é a fonte única de instruções deste repositório (`CLAUDE.md` importa `@AGENTS.md`; edite sempre `AGENTS.md`).

## Sobre o projeto
Serviço HTTP de upload, armazenamento em nuvem compatível com S3/Cloudflare R2 e exportação CSV de mídias (projeto prático de pós-graduação).

## Stack e onde mora o código
- **Runtime e HTTP:** Node.js (ESM) + TypeScript + Fastify 5 (`@fastify/multipart`, `@fastify/cors`, `@fastify/swagger`) + validação Zod (`fastify-type-provider-zod`).
- **Banco e storage:** PostgreSQL (`docker-compose.yml`) + Drizzle ORM (`drizzle.config.ts`, `src/infra/db/`) + `@aws-sdk/client-s3` / `@aws-sdk/lib-storage`.
- **Qualidade e build:** Vitest (`dotenv -e .env.test`), Biome (`biome.json`) e `tsup` (`tsup.config.ts`).
- ** Pastas principais:** `src/app/` (casos de uso e funções de domínio), `src/infra/http/` (servidor e rotas Fastify), `src/infra/db/` (schema e migrations Drizzle), `src/infra/storage/` (cliente S3/R2).

## Armadilhas deste projeto
1. **Banco de teste nas migrations do `pretest`.** `pnpm test` executa automaticamente `pretest` (`dotenv -e .env.test -- drizzle-kit migrate`): o container Postgres e o `.env.test` precisam estar configurados antes de rodar a suíte.
2. **Gerenciador de pacotes.** Use sempre **pnpm** (`pnpm-lock.yaml`), nunca npm ou yarn.
3. **Segurança da máquina.** Nunca mate processos por padrão (`pkill -f` / `pgrep`) e nunca commite `.env` ou `.env.test` com chaves reais de R2/S3.

## Como o agente trabalha aqui
- **Repositório e gerenciador:** `github.com/vHugo00/upload-server` · branch `main` · **pnpm**.
- **Comandos:** `docker compose up -d` · `pnpm dev` · `pnpm db:generate` · `pnpm db:migrate` · `pnpm test` · `pnpm build` · lint/format: `npx @biomejs/biome check .`.
- **Gosto técnico:** casos de uso desacoplados de HTTP (retorno tipado/Either quando adotado no módulo), validação Zod estrita nas rotas, zero `any`, sem comentários óbvios e sem travessão em textos ou documentação.
