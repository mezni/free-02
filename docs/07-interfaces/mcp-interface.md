# MCP Interface

## Initial tools
- `list_agents`: return agents visible to the authenticated principal.
- `invoke_agent`: request execution of an authorized published agent version.
- `get_execution`: retrieve status/result only when the caller is authorized.

## Requirements
- Bind MCP calls to the actual developer identity.
- Validate credentials and scope.
- Do not expose hidden agents or unauthorized metadata.
- Invocation authorization is independent of discovery.
- Return execution ID for asynchronous execution.
- Validate all arguments and outputs.
- Record correlation IDs and audit events.

Transport choice and Copilot client compatibility must be tested against the target versions.
