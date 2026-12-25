# Personas and Roles

| Persona | Primary goals | Typical permissions (subject to policy) |
|---|---|---|
| Developer | Discover and invoke agents; inspect own/team executions | Discover, invoke, read permitted results |
| Agent Owner | Register, update and publish owned agents | Manage owned agent definitions and versions |
| Team Lead | Manage team membership and team-scoped access | Delegated team administration |
| Approver | Decide approval requests | Approve/reject assigned requests |
| Platform Admin | Configure platform and manage operations | Platform administration, audited |
| Security Officer / Auditor | Inspect decisions and evidence | Read security/audit evidence |
| FinOps Analyst | Analyze usage and cost | Read cost and usage reports |

Roles do not automatically imply unrestricted access. Authorization must also evaluate tenant/team,
agent grants, resource scope, environment and policy.
