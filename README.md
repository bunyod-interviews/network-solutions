# Network Solutions

Internal ticket tracking app — FastAPI backend and React frontend.

## Projects

| Project | Stack | Docs |
| ------- | ----- | ---- |
| [backend](./backend/) | FastAPI, SQLModel, SQLite | [backend/README.md](./backend/README.md) |
| [frontend](./frontend/) | React, TypeScript, Vite | [frontend/README.md](./frontend/README.md) |

## Quick start

Run both services locally (backend on `:8000`, frontend on `:3000`):

```bash
# Backend
cd backend && ./scripts/setup.sh && ./scripts/dev.sh

# Frontend (separate terminal)
cd frontend && pnpm install && cp .env.example .env && pnpm dev
```

API docs: http://localhost:8000/docs
