# ScoreDash — Volleyball Match Dashboard

## Overview
Dashboard web app for viewing volleyball match data from the VBScore scorekeeper app. Shares the Firebase project `volleyball-scorekeeper-app`.

## Tech Stack
- React 19 + Vite + TypeScript
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- Firebase Auth (email/password) + Firestore
- react-router-dom for routing

## Commands
- `npm run dev` — start dev server
- `npm run build` — type-check + production build
- `npx tsc --noEmit` — type-check only

## Architecture
- **Types & utils** (`src/types/`, `src/utils/`) — copied/adapted from `../volleyball_app/`. `match.ts` types are shared verbatim. `derived.ts` has read-only functions (no rotation/mutation deps).
- **Firebase** (`src/config/firebase.ts`) — initialized from `.env.local` vars
- **Services** (`src/services/`) — auth, user profiles, Firestore match CRUD
- **Auth** — email/password with email verification. Roles: `admin` | `viewer`. First admin set manually in Firestore.
- **Dashboard** — real-time `onSnapshot` listener, client-side search/filter, card/list toggle (persisted to localStorage)
- **Match detail** — real-time single-match listener, set summaries, event timeline, metadata panel

## Path Aliases
`@/` maps to `src/` (configured in both `vite.config.ts` and `tsconfig.app.json`)

## Dark Theme
Slate-800/slate-900 palette matching the volleyball app.
