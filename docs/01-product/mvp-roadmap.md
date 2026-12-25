# MVP Roadmap

## MVP 1 — Foundation & Portal
Deliver a runnable application foundation and an early usable portal.
- Repository, Python environment using `uv`, Docker Compose and CI baseline.
- FastAPI modular skeleton and PostgreSQL migrations.
- Native authentication, initial users/teams and basic authorization foundation.
- Portal layout, navigation, design system, dashboard/catalog/execution screens.
- Mock data is acceptable for screens whose backend capabilities are not yet delivered.

Exit: a user can authenticate and navigate the portal; backend and database run locally.

## MVP 2 — Agent Registry & Execution
- Agent manifest schema and validation.
- Agent registry, ownership, versioning and publication lifecycle.
- Standards resolver and immutable standards snapshot.
- Execution manager, dispatcher and first isolated runtime.
- Code Review Agent and structured findings.
- Portal catalog and execution views connected to real APIs.

Exit: an authorized operator registers an agent and runs it through the platform.

## MVP 3 — Copilot Integration & Governance
- MCP server and discovery/invocation tools.
- Developer identity propagation and token validation.
- Policy engine and team/resource/environment authorization.
- Tool gateway, secret references and audit.
- VS Code/Copilot end-to-end integration.
- Two-team and DEV/PROD authorization validation.

Exit: an authorized developer invokes an agent from Copilot and receives governed, traceable results.

## MVP 4 — Enterprise Operations
- Durable workflows and human approval.
- Golden Dataset evaluation and quality gates.
- Observability, security operations and FinOps.
- Immutable artifact promotion across environments.
- Enterprise connectors, backup/recovery and production hardening.

Exit: governed agents can be evaluated, approved, promoted and operated across environments.

## Delivery rule
Each MVP extends the same codebase and contracts. It is not a separate application.
