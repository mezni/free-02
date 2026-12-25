# Architecture Overview

## Architectural style
Hybrid architecture:
- Modular Monolith for the Control Plane.
- Separate execution boundary for agents.
- API-first contracts and ports/adapters.
- Agents are independently packaged and versioned.

## Logical components
- Clients: Portal and VS Code/Copilot.
- Entry points: Platform API and MCP Gateway.
- Control Plane: Identity, Teams, Authorization, Catalog, Standards, Executions, Workflows,
  Approvals, Integrations, Evaluations, Artifacts and Audit.
- Execution: Execution Manager, Dispatcher and isolated agent runtime.
- Gateways: Tool Gateway, Model Gateway and Secret Gateway.
- Infrastructure: PostgreSQL, Outbox, object storage, OCI registry and observability.

## Execution flow
1. Client calls MCP/API.
2. Authenticate the caller and construct a trusted principal.
3. Resolve agent/version and applicable team/environment.
4. Authorize action, resource and tool requirements.
5. Resolve and snapshot applicable standards.
6. Persist execution and dispatch intent transactionally.
7. Dispatcher starts an isolated agent runtime.
8. Agent accesses models/tools only through controlled gateways.
9. Validate structured output and store artifacts.
10. Persist status, audit and telemetry; return execution ID/result.

## Technology baseline
- Backend: Python 3.12, FastAPI, `uv`.
- Frontend: React, TypeScript, Vite; Fluent UI is a candidate design system.
- Database: PostgreSQL.
- Local environment: Docker Compose.
- Observability: OpenTelemetry-compatible instrumentation.
- Runtime packaging: OCI containers when runtime isolation is introduced.

Validate versions and client standards before implementation.
