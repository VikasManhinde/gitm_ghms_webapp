# GITM_GHMS Backend

Guest House Management System — Backend Phase 1: Project Foundation.

## Tech Stack

- Node.js v24
- Express.js
- JavaScript (ES modules)
- PostgreSQL
- Prisma ORM (Prisma Client + Prisma Migrate)
- Argon2id password hashing
- Winston logging
- Zod environment validation

## Implemented

- Express backend foundation with security headers, CORS, rate limiting, and body parsing.
- PostgreSQL database configuration via Prisma datasource.
- Prisma schema and migrations (`prisma/schema.prisma`, `prisma/migrations/`).
- All 13 application models, including `AuthSession`.
- Argon2id password hashing utility.
- Initial Super Admin provisioning script (`npm run create:super-admin`).
- Health endpoint (`GET /api/health`).
- Graceful shutdown on `SIGINT` / `SIGTERM` with Prisma disconnect.
- Centralized error-handling middleware.

## Not yet implemented

- Admin / Super Admin login API.
- Session authentication middleware.
- Role-based authorization middleware.
- Logout and session revocation API.
- CSRF protection.
- Applicant OTP application workflow.
- Room management APIs.
- Application management APIs.
- Email notification workflow.

Do not claim unfinished functionality as implemented.

## Project structure

```
Backend/
  prisma/
    schema.prisma
    migrations/
      20261221103619_init/migration.sql
      20261221111924_add_auth_session/migration.sql
      migration_lock.toml
  prisma.config.js
  scripts/
    create-super-admin.js
  src/
    app.js
    server.js
    config/
      env.js
      logger.js
      prisma.js
    middleware/
      errorHandler.js
      notFound.js
    routes/
      health.js
    utils/
      password.js
  package.json
  package-lock.json
  .env.example
  .gitignore
```

## Setup

1. Install dependencies:

```sh
npm install
```

2. Configure `.env` using `.env.example`:

```sh
cp .env.example .env
```

3. Set `DATABASE_URL` to your local PostgreSQL database.

4. Set `SHADOW_DATABASE_URL` for local Prisma development migrations.

5. Validate the schema:

```sh
npx prisma validate
```

6. Generate Prisma Client:

```sh
npx prisma generate
```

7. Apply migrations:

- Local development:

```sh
npx prisma migrate dev
```

- Production deployment:

```sh
npx prisma migrate deploy
```

8. Start the development server:

```sh
npm run dev
```

Start the production server:

```sh
npm start
```

## API

`GET /api/health` — returns `{ status: "ok", message: "Backend is running" }` with HTTP 200 when the backend and database are connected. Returns HTTP 503 when the database health check fails.

## Super Admin provisioning

`npm run create:super-admin`

It is a secure deployment/setup script that provisions the initial `SUPER_ADMIN` account. It must not be exposed as a public API and should only be executed when intentionally provisioning the initial account. Do not execute it during setup unless you intend to create the account.

## Notes

- Actual secrets must never be committed. `.env` is ignored by git; only `.env.example` is tracked with placeholder values.
- No database, authentication, or booking APIs are implemented beyond the foundation described above.