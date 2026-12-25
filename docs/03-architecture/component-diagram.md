# Component Diagram

```mermaid
flowchart TB
  subgraph Clients
    Portal[React Portal]
    IDE[VS Code / GitHub Copilot]
  end
  subgraph Entry
    API[FastAPI Platform API]
    MCP[MCP Gateway]
  end
  subgraph ControlPlane[Control Plane - Modular Monolith]
    Identity[Identity]
    Teams[Teams]
    Authz[Policy Engine]
    Catalog[Agent Catalog]
    Standards[Standards Resolver]
    Exec[Execution Manager]
    Approvals[Approvals]
    Audit[Audit / AgentOps]
  end
  subgraph ExecutionPlane[Execution Plane]
    Dispatcher[Dispatcher]
    Runtime[Isolated Agent Runtime]
    ToolGW[Tool Gateway]
    ModelGW[Model Gateway]
  end
  DB[(PostgreSQL)]
  Artifacts[(Artifact Storage)]
  Registry[(OCI Registry)]
  SI[Enterprise Systems]
  Models[Approved Model Providers]

  Portal --> API
  IDE --> MCP --> API
  API --> Identity
  API --> Authz
  API --> Catalog
  API --> Exec
  Catalog --> DB
  Teams --> DB
  Authz --> DB
  Standards --> DB
  Exec --> DB
  Exec --> Dispatcher --> Runtime
  Runtime --> ToolGW --> SI
  Runtime --> ModelGW --> Models
  Runtime --> Artifacts
  Runtime -. image .-> Registry
  Audit --> DB
  Approvals --> DB
```

The diagram is logical. Physical deployment topology and network boundaries are documented separately.
