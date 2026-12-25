# Testing Strategy

Testing pyramid:
1. Unit tests for domain rules and application services.
2. Integration tests for PostgreSQL repositories, API and adapters.
3. Contract tests for API, MCP, agent and tool schemas.
4. Security tests for authorization, isolation and secret handling.
5. End-to-end tests for portal and Copilot/MCP workflows.
6. Evaluation tests for agent quality using versioned golden datasets.

Run tests in CI and locally. A phase is not complete solely because the happy path works.
