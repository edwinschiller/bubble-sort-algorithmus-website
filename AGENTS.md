# AGENTS.md

## Cursor Cloud specific instructions

This is a **Next.js 16 (App Router)** single-page educational app about the Bubble Sort algorithm (German language). It is fully client-side with no backend, database, or external APIs. All state is stored in the browser's `localStorage`.

### Services

| Service | Command | Port |
|---|---|---|
| Dev server | `npm run dev` | 3000 |

### Key commands

- **Install deps**: `npm install`
- **Lint**: `npm run lint` (ESLint 9 with `eslint-config-next`)
- **Build**: `npm run build`
- **Dev server**: `npm run dev` (runs on port 3000)

### Notes

- No environment variables or secrets are required.
- No Docker, database, or external service dependencies.
- The build uses Turbopack by default.
- The app is in German; all UI text and exercises are localized.
