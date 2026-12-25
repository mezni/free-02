# Tool Execution Security

Every tool invocation must pass through the Tool Gateway:
1. Authenticate the calling workload and preserve originating principal/execution context.
2. Resolve connector and operation metadata.
3. Authorize subject, agent grant, operation, resource and environment.
4. Validate arguments against schema and operation-specific constraints.
5. Apply quotas, timeout and rate limits.
6. Resolve scoped credentials without exposing values to the agent.
7. Execute and validate response.
8. Audit decision and outcome with redaction.

Never allow an agent to call a connector directly with unrestricted credentials.
