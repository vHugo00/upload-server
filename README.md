# Upload Server

An image upload API that streams files to Cloudflare R2 and stores their metadata in PostgreSQL. Built with Fastify, Drizzle ORM and Zod.

It is the backend for [upload-server-web](https://github.com/vHugo00/upload-server-web).

## Features

- Streams uploads to R2 without writing them to disk
- Accepts JPG, PNG and WebP files up to 10 MB
- Lists uploads with search, sorting and pagination
- Exports uploads to CSV using a database cursor and streams
- OpenAPI docs generated from the Zod schemas

> [!WARNING]
> This API has no authentication or rate limiting and accepts requests from any origin. Add those before exposing it to the internet.

## Getting started

You need Node.js 24, pnpm 11 or later, Docker, and a Cloudflare R2 bucket with public access enabled.

```bash
git clone https://github.com/vHugo00/upload-server.git
cd upload-server
pnpm install
cp .env.example .env
```

Fill in the Cloudflare variables in `.env`, then run:

```bash
docker compose up -d pg
pnpm db:migrate
pnpm dev
```

The API runs at http://localhost:3333 and the docs at http://localhost:3333/docs.

## Environment variables

| Name | Description |
| --- | --- |
| `PORT` | API port. Defaults to `3333` |
| `NODE_ENV` | `development`, `test` or `production` |
| `DATABASE_URL` | PostgreSQL connection string |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| `CLOUDFLARE_ACCESS_KEY_ID` | R2 API token access key |
| `CLOUDFLARE_SECRET_ACCESS_KEY` | R2 API token secret |
| `CLOUDFLARE_BUCKET` | Bucket name |
| `CLOUDFLARE_PUBLIC_URL` | Public URL of the bucket |

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/uploads` | Upload an image as `multipart/form-data`, in the `file` field |
| `GET` | `/uploads` | List uploads. Accepts `searchQuery`, `sortBy`, `sortDirection`, `page` and `pageSize` |
| `POST` | `/uploads/exports` | Export uploads to CSV. Accepts `searchQuery` |

```bash
curl -F "file=@photo.png;type=image/png" http://localhost:3333/uploads
```

```json
{ "url": "https://<your-bucket>/images/<id>-photo.png" }
```

## Where to look

| File | What it shows |
| --- | --- |
| [`src/infra/storage/upload-file-to-storage.ts`](src/infra/storage/upload-file-to-storage.ts) | Streaming an upload to R2 with the AWS SDK |
| [`src/app/functions/upload-image.ts`](src/app/functions/upload-image.ts) | Validating the file and cleaning up when it exceeds the limit |
| [`src/app/functions/export-uploads.ts`](src/app/functions/export-uploads.ts) | Building a CSV from a database cursor without loading everything in memory |
| [`src/infra/shared/either.ts`](src/infra/shared/either.ts) | Error handling with the Either pattern |
| [`.github/workflows/main.yml`](.github/workflows/main.yml) | Building, scanning with Trivy and pushing the image to Amazon ECR |

## Tests

The tests use the `upload_test` database, which Docker creates on first start. R2 is mocked.

```bash
docker compose up -d pg
pnpm test
```

## Docker

```bash
docker compose up -d --build
```

This runs the API and the database. Migrations are not applied automatically, so run `pnpm db:migrate` once.

## Related

The ECR repository used by the pipeline is created by [IaC-Pulumi-AWS](https://github.com/vHugo00/IaC-Pulumi-AWS).

## License

[MIT](LICENSE)
