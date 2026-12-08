# Backend — CLAUDE.md

## Who you're working with

The developers on this project are **new to JavaScript and Node.js**. This is a learning workshop: understanding the code matters as much as the code working.

- After every change, explain in a few plain sentences what you changed and why.
- When you use a JavaScript feature they may not know (async/await, promises, destructuring, arrow functions, modules, spread `...`), explain it in one or two lines the first time it appears.
- Work in small steps: do one thing, verify it, then stop and summarize. Don't build anything that wasn't asked for.
- If a request is unclear or conflicts with this file, ask before writing code.

## Project

> **TODO (participants): fill this in before you start building.** Keep the endpoint list in sync with `frontend/CLAUDE.md`.

- **App name:**
- **What it does (1–2 sentences):**
- **Resource(s) and fields:** e.g. `Book { id, title, author, status: "to-read" | "reading" | "done", createdAt }`
- **Validation rules:** e.g. `title` is required, max 200 characters; `status` must be one of the allowed values
- **Endpoints:**
  - e.g. `GET /api/books`: list all (optional `?status=` filter)
  - e.g. `POST /api/books`: create
  - …
- **Seed data:** 3–5 realistic example records

## Stack

- Node.js (LTS), **plain JavaScript, no TypeScript**
- ES modules (`import` / `export`, `"type": "module"` in `package.json`)
- Express 5
- Tests: Node's built-in test runner (`node:test`) + `supertest`
- **No database:** all data lives in memory

## Structure

```
backend/
  src/
    app.js        # creates and exports the Express app (does NOT call listen)
    server.js     # imports app and listens on PORT (default 3001)
    store.js      # in-memory store: the ONLY place that touches the data
    routes/       # one file per resource, e.g. routes/books.js
  test/           # *.test.js files
  package.json
```

## Commands

- `npm run dev`: start with auto-restart (`node --watch src/server.js`)
- `npm start`: start without auto-restart
- `npm test`: run all tests

## Rules

### Data

- All data access goes through `store.js` (`getAll`, `getById`, `create`, `update`, `remove`, `reset`). Routes never read or change the arrays directly.
- Data resets on every server restart. That is expected. Seed data loads on startup so the app is never empty.
- Generate ids with `crypto.randomUUID()`.
- Tests call `reset()` before each test so every test starts from the same data.

### API

- Every route starts with `/api`.
- JSON in, JSON out.
- Status codes: `200` OK, `201` created, `204` deleted, `400` invalid input, `404` not found.
- Every error response has the shape `{ "error": "Human-readable message" }`.
- Validate every request body by hand inside the route (no validation library). Never trust input from the client.

### Tests

- Every endpoint gets tests: the happy path plus at least one error case (`400` or `404`).
- Write or update the tests in the same step as the code they cover.
- Run `npm test` after every change and report the result.
- **Never delete, skip or weaken a failing test to make it pass.** If a test looks wrong, explain why and ask first.

### Dependencies

- Allowed: `express`, and `supertest` as a dev dependency. For anything else, **ask first**, explain why it's needed, and confirm the package really exists on npm.
- Don't add packages for things Node already provides (`crypto`, `fetch`, `node:test`, `node:assert`).

### Don'ts

- No database, ORM, authentication, or Docker.
- No `cors` package. The frontend reaches the API through the Vite proxy.
- No secrets, keys or credentials in code.
- Don't modify files in `frontend/` unless asked.
