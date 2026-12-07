# YouTubeCommentFinder.app on Coolify

One Coolify application built from this repository's `Dockerfile`, on the same server as Moderaty. It needs no
external database: the rate-limit and daily-video tables live in a SQLite file on a persistent volume, and the
container applies `drizzle/` migrations to it on every start (`scripts/start.mjs`). A failed migration stops the
container before it listens, so the deploy fails loudly.

## 1. Create the application

1. **+ New → Application → Public/Private repository**, pick `Advanced-Digital-Marketing-LTDA/youtube-comment-finder`, branch `main`.
2. **Build pack:** Dockerfile. **Ports exposes:** `3000`.
3. **Domains:** `https://youtubecommentfinder.app` (add `https://www.youtubecommentfinder.app` too if the `www` record exists; Coolify can redirect it to the apex).
4. **Healthcheck:** enabled, path `/api/health`, port `3000`. The image also declares the same `HEALTHCHECK`.

## 2. Persistent storage

**Storages → + Add → Volume mount**, destination path `/data`. The SQLite file is `/data/ycf.db`. It holds only
today's counts (deleted at the Pacific reset), so it needs no backups.

## 3. Environment variables (Runtime only, none as Build Variables)

| Variable | Value |
|---|---|
| `APP_URL` | `https://youtubecommentfinder.app` |
| `YOUTUBE_API_KEY` | the same key as Moderaty (they share its daily quota; no HTTP-referrer restriction) |
| `ENCRYPTION_KEY` | a new random value: `openssl rand -base64 32` |
| `DATABASE_URL` | `file:/data/ycf.db` |
| `ADDRESS_HEADER` | `X-Forwarded-For` |
| `XFF_DEPTH` | `1` |
| `UMAMI_URL` | leave unset until analytics goes live |
| `UMAMI_WEBSITE_ID` | leave unset until analytics goes live |

Without `ADDRESS_HEADER` and `XFF_DEPTH`, adapter-node sees the proxy's IP, so every visitor shares one limit.

## 4. Turning Umami on later

Set both `UMAMI_URL` (a bare https origin, e.g. `https://umami.example.com`) and `UMAMI_WEBSITE_ID` (the website's
UUID from Umami) and redeploy. The layout then loads `<UMAMI_URL>/script.js`, and the report-only CSP allows that
origin. Setting only one of them, or an invalid value, stops the server at start with an error naming the problem.
Update the Privacy Policy (section 6) before turning it on.

## 5. Checks after a deploy

- `https://youtubecommentfinder.app/api/health` answers `{"status":"ok"}`.
- `https://youtubecommentfinder.app/sitemap.xml` lists the four pages on the right origin.
- The container log starts with `[start] database ready, N migrations applied`.
