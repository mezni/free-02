# Database Design

## Initial relational areas
- Identity: users, credentials metadata, sessions, API credentials.
- Organization: teams, team_memberships, environments.
- Authorization: roles, role_permissions, grants, policy_versions.
- Catalog: agents, agent_versions, publication_events.
- Standards: standards_sources, standards_versions, standards_snapshots.
- Execution: executions, execution_attempts, outbox_events.
- Audit: audit_events.
- Later: workflows, workflow_steps, approvals, evaluations, connector metadata.

## Design requirements
- Use UUID or another consistently selected identifier strategy.
- Enforce foreign keys and unique constraints.
- Add tenant/team scoping to relevant records and query paths.
- Use transactions for execution + outbox creation.
- Store timestamps in UTC.
- Keep secret material outside ordinary application tables; store references/metadata only.
- Define retention and deletion behavior before production.

Exact schema, indexes, partitioning and retention are TBD and require migration-level design.
