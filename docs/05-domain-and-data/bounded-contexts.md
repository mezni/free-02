# Bounded Contexts

| Context | Owns | Must not own |
|---|---|---|
| Identity | Authentication, credentials, sessions | Business authorization policy |
| Teams | Team membership and environment association | Agent publication |
| Authorization | Policy evaluation, grants and decisions | Password/session storage |
| Catalog | Agent definitions and versions | Runtime execution |
| Standards | Standards source and resolution snapshots | Authorization grants |
| Executions | Execution lifecycle and attempts | Agent business logic |
| Workflows | DAG definitions and workflow state | Identity credential validation |
| Approvals | Approval requests and decisions | Direct tool execution bypass |
| Integrations | Connector metadata and contracts | Secret values in catalog |
| Evaluations | Dataset, evaluation run and quality gates | Agent runtime secrets |
| Audit | Append-oriented security and operational evidence | Mutable business state |
