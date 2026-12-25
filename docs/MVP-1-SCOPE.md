# MVP 1 — Foundation & Portal

## Objective
Deliver a runnable local foundation and portal. MVP 1 proves authentication and navigation, not agent execution.

## Included
- Docker Compose repository and PostgreSQL
- FastAPI modular monolith with Identity, Teams, Authorization and Dashboard modules
- Native email/password authentication with Argon2id password hashing and short-lived JWT
- User, Team and Membership persistence
- Initial role baseline and protected API endpoints
- React portal with Dashboard, Agent Catalog and Executions
- Catalog and execution pages clearly marked as illustrative mock data

## Explicitly deferred
Agent registry persistence and authoring, execution runtime, workflows, MCP, LLM gateway, Tool Gateway,
approvals, policy administration, enterprise OIDC, advanced audit/AgentOps, Redis, message broker,
Temporal, Kubernetes, Keycloak and Azure deployment.

## Acceptance checklist
- [ ] `docker compose up --build` starts the database, API and portal.
- [ ] Alembic migration runs successfully.
- [ ] Development administrator is seeded idempotently.
- [ ] Valid credentials authenticate and return a short-lived access token.
- [ ] Invalid credentials return HTTP 401.
- [ ] Protected endpoints reject missing/invalid tokens.
- [ ] `/api/v1/auth/me`, `/api/v1/teams` and `/api/v1/dashboard/summary` work with a valid token.
- [ ] User can navigate Dashboard, Agent Catalog and Executions.
- [ ] Mock catalog/execution records are labelled as demo data.
