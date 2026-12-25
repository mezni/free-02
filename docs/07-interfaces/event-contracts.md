# Event Contracts

Candidate events:
- `AgentPublished`
- `ExecutionRequested`
- `ExecutionDispatched`
- `ExecutionStarted`
- `ExecutionCompleted`
- `ExecutionFailed`
- `ApprovalRequested`
- `ApprovalDecided`
- `WorkflowResumed`

Every event should include event ID, schema version, occurred-at timestamp, correlation ID and
relevant aggregate identifier. Avoid embedding secrets or unnecessary sensitive payloads. Consumers
must be idempotent; event delivery may be at least once.
