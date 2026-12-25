# Domain Model

Primary aggregates proposed:
- User
- Team
- Agent
- AgentVersion
- StandardsSnapshot
- Execution
- ExecutionAttempt
- WorkflowDefinition
- WorkflowExecution
- ApprovalRequest
- ToolConnector
- EvaluationRun
- AuditEvent

Aggregate boundaries and invariants must be validated before persistence implementation. Published
agent versions and approval evidence should be immutable or append-only where feasible.
