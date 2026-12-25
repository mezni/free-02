# API Overview

The Platform API is the primary application boundary for the Portal and MCP adapter. Use versioned
REST endpoints and consistent error envelopes. Exact paths and schemas are to be generated from
the implemented OpenAPI contract.

Candidate resource groups:
- `/api/v1/auth`
- `/api/v1/users`
- `/api/v1/teams`
- `/api/v1/agents`
- `/api/v1/executions`
- `/api/v1/standards`
- `/api/v1/approvals` (later MVP)
- `/api/v1/evaluations` (later MVP)

Do not publish an endpoint in this document as implemented until it exists in OpenAPI and tests.
