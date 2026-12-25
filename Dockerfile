FROM node:24.18.0-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --include=dev
COPY . .
RUN npm run typecheck && npm run build

FROM node:24.18.0-bookworm-slim AS runtime
ENV NODE_ENV=production PORT=8000 DRAIN_MS=8000
WORKDIR /app
COPY package.json package-lock.json ./
RUN apt-get update && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/* \
    && npm ci --omit=dev && npm cache clean --force
COPY --from=build --chown=node:node /app/build ./build
COPY --from=build --chown=node:node /app/server ./server
USER node
EXPOSE 8000
# The short interval lets the proxy notice a stopping container within DRAIN_MS, which has to stay below Docker's
# stop timeout (10 s by default). The home page is checked too, so a broken build never counts as healthy.
HEALTHCHECK --interval=2s --timeout=5s --retries=2 --start-period=15s CMD curl -fsS --fail-early -o /dev/null http://127.0.0.1:8000/healthz -o /dev/null http://127.0.0.1:8000/
CMD ["node", "server/index.ts"]
