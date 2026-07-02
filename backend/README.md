# Network Solutions API

FastAPI + SQLModel + SQLite backend for internal ticket tracking. Supports
filtering, search, sorting, pagination, and HTTP Basic Auth for admin delete.
CORS is enabled for the Vite frontend (`http://localhost:3000` by default).

## Setup

```bash
cd backend
./scripts/setup.sh
```

Creates `.venv`, installs dependencies, and copies `.env.example` to `.env` if missing.

Manual alternative:

```bash
cd backend
python -m venv .venv
source .venv/Scripts/activate   # Windows bash; use .venv/bin/activate on *nix
pip install -r requirements.txt
cp .env.example .env
```

## Run

| Mode | Command |
| ---- | ------- |
| dev | `./scripts/dev.sh` |
| start | `./scripts/start.sh` |

Dev reloads on change (`--reload`); start binds `0.0.0.0:8000`.

## Configuration

| Variable | Default | Description |
| -------- | ------- | ----------- |
| `ADMIN_USERNAME` | `admin` | Basic Auth user for delete |
| `ADMIN_PASSWORD` | `admin` | Basic Auth password for delete |
| `DATABASE_URL` | `sqlite:///./tickets.db` | SQLAlchemy connection string |
| `DEFAULT_PAGE_SIZE` | `10` | List default when `page_size` omitted |
| `MAX_PAGE_SIZE` | `100` | Upper cap for `page_size` |
| `CORS_ORIGIN` | `http://localhost:3000` | Allowed frontend origin |

## Test

```bash
pytest -q
```

## Migrations

Schema is managed by Alembic. Run migrations before starting the server:

```bash
./scripts/migrate.sh
```

`setup.sh` runs migrations automatically on first install.

If upgrading an existing `tickets.db` created before migrations:

```bash
alembic stamp 001
alembic upgrade head
```

## Project layout

```text
app/
  main.py     FastAPI app, CORS, lifespan DB init
  core/       config, database, security
  domain/     enums, SQLModel tables
  schemas/    request/response DTOs
  services/   business logic + queries
  api/        tickets router
scripts/      setup, dev, start, migrate
tests/        API and business-rule tests
```

## Frontend handoff

The single source of truth for the contract is the live OpenAPI schema:

- Swagger UI: http://localhost:8000/docs
- Raw schema: http://localhost:8000/openapi.json

### Ticket model

| Field | Type | Notes |
| ----- | ---- | ----- |
| `id` | int | Auto-generated |
| `title` | string | 3–120 chars |
| `description` | string \| null | Optional; 1–1000 chars when set |
| `status` | `new` \| `in_progress` \| `done` | Default `new` |
| `priority` | `low` \| `normal` \| `high` | Default `normal` |
| `created_at` | datetime | UTC |
| `updated_at` | datetime \| null | Set on status change |

### Endpoints

- `GET /tickets` → `{items, total, page, page_size}`. Query params:
  `status` (`new|in_progress|done`), `priority` (`low|normal|high`), `q`,
  `sort_by` (`created_at|priority`), `order` (`asc|desc`), `page` (≥1),
  `page_size` (default from env, max 100).
- `POST /tickets` → create (`title` 3–120, optional `description` 1–1000,
  optional `priority`, default `normal`). Returns `201`.
- `GET /tickets/{id}` → single ticket.
- `PATCH /tickets/{id}/status` → change status (rules enforced).
- `DELETE /tickets/{id}` → HTTP Basic Auth required. Returns `204`.

### Admin auth (frontend)

No login endpoint. Store admin credentials in frontend state after the user logs in.
Send them on every delete:

```http
Authorization: Basic YWRtaW46YWRtaW4=
```

(`btoa("admin:admin")` in the browser; values come from `.env`)

### Rules / status codes

- `done` tickets are immutable (no status change, no delete) → `409`.
- Unknown id → `404`; invalid input → `422`.
- Delete without or with invalid credentials → `401`.
