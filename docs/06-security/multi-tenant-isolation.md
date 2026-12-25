# Multi-tenant Isolation

- Resolve team membership from authenticated server-side identity.
- Apply team scope to catalog, execution, artifacts, approvals and audit queries.
- Enforce isolation in application services and, where suitable, database constraints/RLS.
- Never rely solely on frontend filtering.
- Separate secrets and technical identities by environment and client/team boundary as required.
- Test horizontal privilege escalation, identifier substitution and cross-team artifact access.
- Shared agent code does not mean shared runtime state or data.
