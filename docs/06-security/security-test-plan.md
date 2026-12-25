# Security Test Plan

Minimum negative tests:
- Unauthenticated API and MCP calls are denied.
- Expired, malformed, wrong-audience and revoked credentials are rejected.
- User cannot access another team's agent, execution, artifact or approval.
- User cannot self-assign team membership or permissions.
- Agent manifest cannot grant a tool permission.
- Tool invocation without explicit grant is denied.
- Prompt injection cannot override mandatory policy.
- Expired/modified approval cannot resume an action.
- Replayed write operation does not create duplicate effects where idempotency is supported.
- Secrets do not appear in API responses, logs, traces or artifacts.
- Runtime cannot access host filesystem or unrestricted network.
