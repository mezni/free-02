# Technology Stack

| Concern | Baseline | Notes |
|---|---|---|
| Backend | Python 3.12 + FastAPI | Managed with `uv` |
| Frontend | React + TypeScript + Vite | Fluent UI is a candidate |
| Database | PostgreSQL | Transactional control-plane state |
| Local runtime | Docker Compose | Keep local setup simple |
| Agent packaging | OCI image | Introduce with isolated runtime |
| MCP | Python MCP implementation | Pin and validate SDK version |
| Authentication | Native application auth | No Keycloak for lightweight MVP |
| Password hashing | Argon2id | Use a maintained implementation |
| Tokens | Signed short-lived tokens | Verify issuer, audience, expiry and signature |
| Observability | OpenTelemetry-compatible | Avoid sensitive telemetry |
| CI | GitHub Actions | Tests, lint, type checks and image scanning |

Versions and provider-specific selections are subject to dependency review and client constraints.
