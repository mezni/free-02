# Enterprise Agent Platform — MVP 1

MVP 1 delivers the local foundation and navigable portal:
- Docker Compose development environment
- FastAPI modular-monolith backend
- PostgreSQL persistence with SQLAlchemy 2 async
- Native authentication (Argon2id password hashing, signed JWT access tokens)
- Users, teams, memberships, roles and initial deny-by-default RBAC
- React + TypeScript + Vite portal: Dashboard, Agent Catalog and Executions
- Catalog/execution screens use clearly labelled mock data until later MVPs connect them

**MVP 1 exit criterion:** a user can log in and navigate the portal.

## Architecture

```text
Browser (React :5173)
       | /api/v1/* (Vite proxy)
       v
FastAPI (:8000) ---- PostgreSQL (:5432)
  identity
  teams
  authorization
  dashboard
```

The frontend communicates only with FastAPI. Agent execution, LLM providers, MCP, Tool Gateway,
workflow orchestration, Redis, brokers, Kubernetes, Keycloak and Azure deployment are out of scope.

## Prerequisites
- Docker Engine + Docker Compose plugin
- (Optional for local development outside Docker) Python 3.12+, `uv`, Node.js 22+

## Quick start

1. Copy environment defaults:

   ```bash
   cp .env.example .env
   ```

2. Start the stack:

   ```bash
   docker compose up --build
   ```

3. Open:
   - Portal: http://localhost:5173
   - API docs: http://localhost:8000/docs
   - Health: http://localhost:8000/health

4. Sign in using the seeded development account:
   - Email: `admin@example.local`
   - Password: `ChangeMe-Local-Only-123!`

   Change this password and all development secrets before using any shared environment.

## Local backend development with uv

```bash
cd backend
uv sync
uv run alembic upgrade head
uv run python -m app.seed
uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Local frontend development

```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_BASE_URL=http://localhost:8000` if running Vite without the Docker proxy.

## Configuration and secrets

See `.env.example`. Generate a strong local JWT key with:

```bash
openssl rand -hex 32
```

`SECRET_KEY` is for local development only. Do not commit `.env`, production secrets, tokens,
passwords, or database dumps. Use a managed secret store and environment-specific identities
before deployment.

## Tests

```bash
cd backend
uv sync --extra dev
uv run pytest
```

## Current boundaries / known limitations
- The development seed account is intentionally predictable and must not be used outside local development.
- JWT access tokens are short-lived; refresh-token rotation, browser server-side sessions, MFA,
  password reset and enterprise OIDC are future work.
- Initial roles are `platform_admin`, `team_admin`, `member`, and `viewer`. Authorization is
  enforced on protected backend routes; frontend visibility is not a security boundary.
- Catalog and execution data are demo fixtures, not persisted business records.
- This baseline is a runnable MVP foundation, not a production security certification.
