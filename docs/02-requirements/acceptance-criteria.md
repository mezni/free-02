# Acceptance Criteria

Acceptance criteria must be testable and observable. Examples below are baseline criteria; refine
them into Given/When/Then scenarios before implementation.

## Authentication
- Valid credentials establish an authenticated session.
- Invalid credentials do not disclose whether a username exists.
- Session expiry and revocation are enforced server-side.
- Login attempts are rate-limited and security events are audited.

## Authorization
- Requests without a valid authenticated principal are denied.
- A caller cannot gain access by supplying another team ID in request data.
- Effective access is constrained by subject rights, agent-approved grants, resource scope and
  environment.
- Denials are recorded without logging secrets or sensitive payloads.

## Agent lifecycle
- Invalid manifests are rejected with actionable validation errors.
- Published versions are immutable.
- Agent owner and visibility are explicit.
- Manifest tool requirements do not grant execution permissions.

## Execution
- Each execution has a unique ID and correlated audit events.
- Execution transitions follow the documented state machine.
- Timeouts and resource limits are enforced by the runtime boundary.
- Results are schema-validated and access-controlled.

## MCP
- MCP discovery returns only agents visible to the caller.
- Invocation is authorized independently of discovery.
- The caller identity is propagated and validated; no shared admin identity is used.
