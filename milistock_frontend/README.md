# Mili-Stock Frontend

React 18 + TypeScript, built with [Vite](https://vite.dev). Migrated from Create React App.

## Requirements

- Node.js **22.12 or newer** (Vite 8 and Vitest 5 need it)

## Environment variables

Create `.env` (git-ignored) in this folder:

```
REACT_APP_DONG10_BASEURL=https://your-backend.example.com
```

The `REACT_APP_` prefix is kept from CRA (see `envPrefix` in `vite.config.ts`).
In code, read it with `import.meta.env.REACT_APP_DONG10_BASEURL`, not `process.env`.
Values are baked in at build time, so rebuild after changing them.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` / `npm run dev` | Dev server at http://localhost:3000 |
| `npm run build` | Production build into `build/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run tests once with Vitest |
| `npm run typecheck` | Type-check with `tsc` |

## Notes

- Files that contain JSX must use `.jsx` / `.tsx`; Vite does not parse JSX in `.js`.
- `src/components/` (TSX) and `src/Components/` (JS) are two different folders in git.
  On macOS they merge into one, so `npm run typecheck` reports TS1149/TS1261 casing errors there.
  Those errors do not appear on Linux.
