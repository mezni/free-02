# Interface Catalog

| Interface | Producer | Consumer | Purpose | Security |
|---|---|---|---|---|
| REST API | Platform | Portal / clients | Control-plane operations | AuthN + policy |
| MCP | Platform MCP adapter | Copilot/VS Code | Agent discovery/invocation | Developer identity + policy |
| Agent contract | Platform SDK | Agent runtime | Input/output and lifecycle | Schema validation |
| Tool contract | Tool Gateway | Agent runtime | Controlled tool operations | Per-operation authorization |
| Model contract | Model Gateway | Agent runtime | Approved model access | Provider policy and quotas |
| Event contract | Control Plane | Dispatcher/workers | Async dispatch and status | Authenticated, idempotent consumer |
