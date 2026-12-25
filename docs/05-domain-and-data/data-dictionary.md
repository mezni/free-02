# Data Dictionary

| Field | Meaning | Constraints |
|---|---|---|
| `id` | Stable entity identifier | Unique, immutable |
| `team_id` | Owning or execution team | Must be authorized; never trusted from client alone |
| `environment` | LOCAL/DEV/TEST/PROD context | Enumerated and policy checked |
| `agent_version_id` | Immutable version reference | Must resolve to published/approved version |
| `artifact_digest` | Immutable artifact identity | Verify digest before execution/promotion |
| `execution_id` | Logical execution identifier | Stable across attempts |
| `attempt_id` | One execution attempt | Distinct from logical execution |
| `correlation_id` | Cross-component trace key | Propagated end-to-end |
| `content_hash` | Approval-bound content fingerprint | Revalidate before resume |
| `status` | Lifecycle state | Transition validated by domain logic |

Expand this dictionary with SQL types, nullability, indexes, examples and classification.
