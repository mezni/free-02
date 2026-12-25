# Requirements Traceability Matrix

| Product capability | Story | Backend module | Interface | Test group |
|---|---|---|---|---|
| Agent discovery | US-001 | Catalog / MCP | MCP list tools | MCP discovery tests |
| Agent invocation | US-002 | Executions / MCP | MCP tools/call | MCP E2E |
| Result retrieval | US-003 | Executions | Execution query API | Execution authorization |
| Agent manifest | US-004 | Catalog | Registry API / schema | Manifest validation |
| Independent agent | US-005 | Catalog / Runtime | Agent contract | Extension test |
| Team authorization | US-007, US-008 | Teams / Authorization | Policy API | Cross-team security |
| Standards snapshot | US-010, US-011 | Standards | Standards API | Snapshot and policy tests |
| Runtime isolation | US-013 | Execution | Runtime contract | Runtime security |
| Workflow approval | US-016–018 | Workflows / Approvals | Workflow API | HITL and replay tests |
| Tool execution | US-019, US-020 | Tool Gateway | Tool contract | Tool authorization |
| Evaluation | US-021, US-022 | Evaluations | Evaluation API | Golden dataset |
| Audit and cost | US-023–025 | Audit / AgentOps | Query/event contracts | Audit/FinOps tests |
| Portal | US-026–031 | Portal APIs | REST API | Frontend E2E |

Add concrete endpoint names, test IDs, code locations and status during implementation. This matrix
is intentionally a traceability baseline, not a claim that all endpoints exist.
