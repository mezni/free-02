# Trust Boundaries

```mermaid
flowchart LR
  subgraph TrustedClient[Client boundary]
    IDE[VS Code / Copilot]
    Portal[Browser]
  end
  subgraph PlatformBoundary[Platform trust boundary]
    API[API / MCP]
    IAM[Identity + Policy]
    Core[Control Plane]
    TG[Tool Gateway]
  end
  subgraph UntrustedWorkload[Isolated workload boundary]
    Agent[Agent runtime]
    Input[Prompts / retrieved content / source code]
  end
  subgraph External[External systems]
    SI[Enterprise APIs]
    LLM[Model provider]
    Git[Git standards]
  end
  IDE --> API
  Portal --> API
  API --> IAM --> Core
  Core --> Agent
  Agent --> Input
  Agent --> TG --> SI
  Agent --> LLM
  Core --> Git
```

Treat agent code, prompts, tool outputs, source code and retrieved documents as untrusted. Enforce
network egress, filesystem, CPU/memory/time and identity restrictions at runtime. Gateway policy
must be checked on every tool operation.
