# Entity Relationship Diagram

```mermaid
erDiagram
  USER ||--o{ TEAM_MEMBERSHIP : has
  TEAM ||--o{ TEAM_MEMBERSHIP : includes
  TEAM ||--o{ AGENT : owns
  AGENT ||--o{ AGENT_VERSION : versions
  AGENT_VERSION ||--o{ EXECUTION : runs
  TEAM ||--o{ EXECUTION : scopes
  EXECUTION ||--o{ EXECUTION_ATTEMPT : attempts
  EXECUTION ||--o{ AUDIT_EVENT : records
  EXECUTION ||--o{ APPROVAL_REQUEST : may_require
  USER ||--o{ APPROVAL_REQUEST : decides
```
Conceptual only; add environment, grants, standards snapshots and workflow relationships in detailed schema.
