# GITM_GHMS Backend

Guest House Management System — Backend Phase 1: Project Foundation.

## Tech Stack

- Node.js v24
- Express.js
- JavaScript (ES modules)

## Folder Structure

```
Backend/
  src/
    config/       env.js (Zod validation), logger.js (Winston)
    controllers/
    middleware/   notFound.js, errorHandler.js
    routes/       health.js
    services/
    utils/
    app.js        Express app configuration
    server.js     Entry point
  .env.example
  .gitignore
  package.json
  README.md
```

## Setup

1. Copy `.env.example` to `.env` and adjust values as needed.
2. Install dependencies:

```sh
npm install
```

3. Start the development server:

```sh
npm run dev
```

4. Start the production server:

```sh
npm start
```

## API

`GET /api/health` — returns `{ status: "ok", message: "Backend is running" }` with HTTP 200.

## Notes

- Actual secrets must never be committed. `.env` is ignored by git.
- No database, Prisma, authentication, or booking APIs are implemented in this phase.

