# MVP 1 Architecture Decisions

1. **Modular monolith:** one FastAPI deployment with explicit domain modules; avoid premature microservices.
2. **Native local authentication:** no Keycloak for MVP 1; preserve an IdentityProvider seam for future OIDC.
3. **PostgreSQL:** system of record for identity, teams and memberships.
4. **React + TypeScript + Vite:** portal consumes FastAPI only.
5. **Mock future domains:** Agent Catalog and Executions are navigable previews; persistence/runtime arrive in later MVPs.
6. **Docker Compose first:** one-command local environment; no Kubernetes, broker, Temporal or Redis at this stage.
