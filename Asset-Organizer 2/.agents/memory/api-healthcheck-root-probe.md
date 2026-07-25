---
name: API healthcheck probes service root
description: Why the api-server must return 200 at its mounted root path (/api), not only /api/healthz
---

# API deployment healthcheck probes the service ROOT path

The autoscale deployment healthcheck probes the api-server's **mounted service root** (e.g. `/api`), even when `artifact.toml` sets `[services.production.health.startup] path = "/api/healthz"`. If the root path has no route it returns 404, the deploy flaps as "unhealthy", and new builds may not promote cleanly — which surfaces as "my live site is stale / my recent frontend change is missing on the published site".

**Rule:** the api-server must respond 200 at its mounted root path AND at `/healthz`. Keep a `router.get("/")` returning `{status:"ok"}` alongside the health router.

**Why:** deployment logs showed repeated `healthcheck /api returned status 500` while `/api/healthz` was 200. Root cause was `/api` returning 404 (no root route). The frontend (ar-razzaq) is a separate static service and does not call the api-server at all, so the api-server exists mainly to satisfy the deploy; its health churn was the only real problem.

**How to apply:** when a published multi-service app shows stale content or health churn, check that every service returns 200 at the exact path the platform probes (usually the service's mounted base path), not just a nested `/healthz`. Verify against the production esbuild bundle (`node dist/index.mjs`), not the dev server. After fixing, republish.
