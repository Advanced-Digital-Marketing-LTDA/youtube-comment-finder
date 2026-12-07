# syntax=docker/dockerfile:1
# Coolify deployment image (docs/COOLIFY.md), modelled on Moderaty's.

FROM node:24-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
# --ignore-scripts: never run third-party lifecycle scripts during install. The root `prepare` (svelte-kit sync) is
# skipped too; the SvelteKit vite plugin regenerates .svelte-kit itself during `vite build`.
RUN --mount=type=cache,target=/root/.npm,sharing=locked npm ci --ignore-scripts
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production \
	HOST=0.0.0.0 \
	PORT=3000
COPY --from=builder /app/build build/
# start.mjs applies drizzle/ to the SQLite file on the /data volume, then starts the server.
COPY --from=builder /app/drizzle drizzle/
COPY --from=builder /app/scripts scripts/
COPY --from=builder /app/package.json package.json
COPY --from=builder /app/node_modules node_modules/
# Run as an unprivileged user that owns /data, where Coolify mounts the persistent volume.
RUN addgroup -S app && adduser -S app -G app && mkdir -p /data && chown app:app /data
USER app
VOLUME /data
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
	CMD wget -q -O /dev/null http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "scripts/start.mjs"]
