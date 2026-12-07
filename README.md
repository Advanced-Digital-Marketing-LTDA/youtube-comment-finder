# YouTubeCommentFinder.app

A free tool that searches the public comments on any YouTube video by keyword. SvelteKit 2 (Svelte 5, TypeScript),
adapter-node, SQLite through libSQL and Drizzle.

## Develop

Use Node 24 and npm 11.

```sh
cp .env.example .env   # fill in YOUTUBE_API_KEY and ENCRYPTION_KEY
npm install
mkdir -p data && npm run build && node --env-file=.env scripts/start.mjs
```

`npm run dev` also works once `data/ycf.db` exists (`start.mjs` creates and migrates it).

- `npm run check`: SvelteKit sync and strict diagnostics.
- `npm run test`: the Vitest suite.
- `npm run db:generate`: a new migration after a schema change (`DATABASE_URL` must be set).

## Deploy

Coolify, from the `Dockerfile`: see [docs/COOLIFY.md](docs/COOLIFY.md).
