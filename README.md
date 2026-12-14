# PercelPro Server

REST API for the PercelPro courier management platform. Built with Node.js, Express 5,
TypeScript (ESM) and Mongoose, organized by feature modules.

## Requirements

- Node.js 20+
- A MongoDB (Atlas or local) database

## Setup

```bash
npm install
cp .env.example .env   # then fill in your credentials
npm run dev
```

The API listens on `http://localhost:5000` by default.

## Environment variables

| Variable      | Required | Default       | Description                              |
| ------------- | -------- | ------------- | ---------------------------------------- |
| `NODE_ENV`    | no       | `development` | `development`, `test` or `production`    |
| `PORT`        | no       | `5000`        | HTTP port                                |
| `DB_NAME`     | yes      | -             | MongoDB database name (e.g. `PercelPro`) |
| `MONGODB_URI` | yes      | -             | MongoDB connection string                |
| `CORS_ORIGIN` | no       | `*`           | Comma-separated list of allowed origins  |

Environment variables are validated with Zod at startup; the process fails fast with a
readable error if a required value is missing.

## Scripts

| Script                 | Description                           |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Start with nodemon + tsx (hot reload) |
| `npm run build`        | Compile TypeScript to `dist/`         |
| `npm start`            | Run the compiled server               |
| `npm run type-check`   | Type-check without emitting           |
| `npm test`             | Run the Vitest suite once             |
| `npm run test:watch`   | Run Vitest in watch mode              |
| `npm run format`       | Format the codebase with Prettier     |
| `npm run format:check` | Verify formatting                     |

## API

Base path: `/api/v1`

| Method   | Path            | Description                         |
| -------- | --------------- | ----------------------------------- |
| `GET`    | `/`             | Welcome message                     |
| `GET`    | `/health`       | Service and database health         |
| `GET`    | `/branches`     | List branches (paginated + filters) |
| `POST`   | `/branches`     | Create a branch                     |
| `GET`    | `/branches/:id` | Get one branch                      |
| `PATCH`  | `/branches/:id` | Update a branch (partial)           |
| `DELETE` | `/branches/:id` | Delete a branch                     |

### Query parameters for `GET /branches`

`page` (default `1`), `limit` (default `20`, max `100`), `district`, `area`, `search`.

### Response shape

```json
{ "success": true, "message": "Branches fetched successfully", "data": { "...": "..." } }
```

Errors use:

```json
{ "success": false, "code": "NOT_FOUND", "message": "Branch with id \"...\" not found" }
```

## Project structure

```
src/
├── server.ts                 # bootstrap: connect DB, listen, graceful shutdown
├── app.ts                    # express app: security, routes, error handlers
├── routes/index.ts           # API router aggregator
├── config/                   # env validation and database connection
├── core/                     # cross-cutting concerns
│   ├── errors/               # AppError + centralized error handler
│   ├── middleware/           # notFound, validate
│   ├── utils/                # response helpers
│   └── types/                # express Request augmentation
└── modules/
    └── branch/               # model, types, validation, service, controller, route
```

Each module owns its schema, DTOs, validation, business logic, HTTP handlers and routes.
Controllers stay thin; services hold business logic and never touch `req`/`res`.

## Notes

- Never commit `.env`; it is git-ignored. Rotate credentials that have been shared publicly.
- On a public deployment, restrict `CORS_ORIGIN` to your actual front-end origins.
