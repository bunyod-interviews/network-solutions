# Network Solutions Frontend

React + TypeScript + Vite UI for the ticket tracking assignment.

## Setup

```bash
cd frontend
pnpm install
```

Copy env template:

```bash
cp .env.example .env
```

`VITE_API_URL` in `.env` is required — the app fails at startup if it is missing or invalid.

## Run

```bash
pnpm dev
```

App runs at `http://localhost:3000` by default.

## Scripts

- `pnpm dev` - start local dev server
- `pnpm build` - production build
- `pnpm preview` - preview built app
- `pnpm lint` - run ESLint

## Assignment feature checklist

- [x] Ticket list view
- [x] Filters (status, priority) and search
- [x] Sorting and pagination
- [x] Create ticket form with validation
- [x] Ticket status update flow
- [x] Admin delete flow with Basic Auth
- [x] API integration via `VITE_API_URL`
- [x] Ticket detail dialog (click title to view full ticket)

## Tests

Automated frontend tests are not included in this phase.
