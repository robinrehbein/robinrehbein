# Development — robinrehbein.de

Personal portfolio of Robin Rehbein — software engineer & web architect based in Stuttgart, Germany.

React Router framework mode with React, Express, Vite and Tailwind CSS 4. Pages are server-rendered; no tracking.

## Development

Use Node 24 LTS (24.18.0 in the production image).

```sh
npm ci --include=dev
npm run dev        # Vite development server
npm run typecheck
npm run build      # production output in build/
npm test           # starts and stops the production server for HTTP checks
npm start          # production Express server on port 8000
```

Tests require a production build. `TEST_BASE_URL` can target an already running server instead.

## Deployment

Coolify builds the multistage Dockerfile from the reviewed commit. The production image runs as the unprivileged `node` user, listens on `0.0.0.0:8000` and includes an HTTP healthcheck. When a deploy stops the old container, `/healthz` answers 503 and the server keeps serving for `DRAIN_MS` (8 seconds), so the proxy can move traffic to the new one without failed requests. This relies on the Dockerfile's healthcheck; a healthcheck configured in Coolify should request `/healthz` with a similarly short interval. No database is required. `GITHUB_TOKEN` is optional: with it, `/contributions.json` serves the GitHub contribution calendar behind the footer's GitHub link; without it, the route answers 503 and the rest of the site works as usual. A token without any repository permissions is enough; set it as a runtime variable, not a build variable. `ADMIN_PASSWORD` and `DENO_KV_PATH` are obsolete and must not be configured.

## Structure

- `app/root.tsx` — document, shared navigation and footer
- `app/routes.ts` and `app/routes/` — explicit page routes and 404
- `server/index.ts` — Express production server and security headers
- `components/` — React components
- `lib/site.ts` — portfolio content
- `assets/styles.css` — existing design system
- `scripts/images.mjs` — regenerates `static/img/` (srcset copies) and `static/og/` (social cards) after image or project changes
- `static/` — fonts, photos and project imagery, preserved at their existing URLs
