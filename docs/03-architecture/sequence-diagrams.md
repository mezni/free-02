# Sequence Diagrams

## Agent invocation
```mermaid
sequenceDiagram
  actor Developer
  participant MCP
  participant API
  participant Auth as Identity
  participant Policy as Policy Engine
  participant Catalog
  participant Exec as Execution Manager
  participant Runtime
  Developer->>MCP: invoke agent
  MCP->>API: request + credential
  API->>Auth: validate credential
  Auth-->>API: trusted principal
  API->>Catalog: resolve published version
  API->>Policy: authorize principal/resource/action
  Policy-->>API: allow / deny
  API->>Exec: create execution
  Exec->>Runtime: dispatch isolated job
  Runtime-->>Exec: structured result
  Exec-->>API: execution status/result
  API-->>MCP: execution ID/result
  MCP-->>Developer: response
```

## Approval and resume
```mermaid
sequenceDiagram
  participant Agent
  participant Platform
  participant Approver
  Agent->>Platform: request sensitive action
  Platform->>Platform: persist approval + content hash
  Platform-->>Agent: waiting_approval
  Approver->>Platform: approve/reject
  Platform->>Platform: authenticate and authorize approver
  Platform->>Platform: verify hash and revalidate permissions
  alt approved and still valid
    Platform->>Agent: resume approved action
  else rejected, expired or changed
    Platform-->>Agent: deny resume
  end
```
