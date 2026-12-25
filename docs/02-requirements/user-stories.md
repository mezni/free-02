# User Stories Baseline

Initial baseline: 31 stories, 169 SP. These estimates are relative and must be refined during
planning. The user story list below preserves the supplied story identifiers and scope summaries.

| ID | Epic | User story summary | Priority | SP |
|---|---|---|---|---:|
| US-001 | E1 | List agents from Copilot | M | 3 |
| US-002 | E1 | Invoke Code Review Agent from Copilot and receive execution ID/findings | M | 5 |
| US-003 | E1 | Consult execution status/result with authorization | M | 3 |
| US-004 | E2 | Declare agent in agent.yaml with schema/version validation | M | 5 |
| US-005 | E2 | Add independent agent without Control Plane redeployment | M | 5 |
| US-006 | E2 | Version/deprecate immutable agent versions and retain history | S | 3 |
| US-007 | E3 | Enterprise/shared/private team scope | M | 5 |
| US-008 | E3 | Authorize subject, agent, action, resource and environment; audit denials | M | 5 |
| US-009 | E3 | Client IAM integration using Entra/OIDC | S | 8 |
| US-010 | E4 | Resolve contextual standards and snapshot version | M | 5 |
| US-011 | E4 | Protect mandatory rules; authorized changes to optional rules | M | 3 |
| US-012 | E4 | Search documents with ACL/version references; treat prompt injection as data | S | 8 |
| US-013 | E5 | Isolated runtime with limits, permissions, structured results and no secret leakage | M | 8 |
| US-014 | E5 | Durable status/retries with Outbox and idempotent consumer | S | 8 |
| US-015 | E5 | Promote same OCI digest DEV→TEST→PROD with gates, approval and rollback | S | 5 |
| US-016 | E6 | Multi-agent DAG with parallel steps, output validation and consolidation | S | 8 |
| US-017 | E6 | Persist approval wait state, authenticated approver and expiry | S | 8 |
| US-018 | E6 | Resume only approved action; verify hash/commit, reauthorize and prevent duplicate effects | S | 5 |
| US-019 | E7 | Authorized business API through versioned REST connector and Tool Gateway | S | 5 |
| US-020 | E7 | Controlled read-only parameterized SQL | C | 5 |
| US-021 | E8 | Golden Dataset evaluation, regression metrics and report | M | 5 |
| US-022 | E8 | Quality Gate blocks risky PROD promotion | S | 5 |
| US-023 | E8 | Correlated audit of execution/decisions without secrets | M | 5 |
| US-024 | E8 | Cost allocation by team/agent/environment, estimated vs actual | S | 5 |
| US-025 | E8 | Detect violations, alert and integrate with SIEM | S | 5 |
| US-026 | E9 | Dashboard KPIs and filters | M | 5 |
| US-027 | E9 | Web agent catalog | M | 3 |
| US-028 | E9 | Read-only execution monitor | M | 5 |
| US-029 | E9 | Workflow monitor | S | 5 |
| US-030 | E9 | Approval center with evidence and idempotent submission | S | 8 |
| US-031 | E9 | Integration administration metadata/status, no secrets | C | 8 |

Priority codes: M = Must, S = Should, C = Could.
