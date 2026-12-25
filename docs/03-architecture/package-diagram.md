# Package Diagram

```mermaid
flowchart TB
  API[api / presentation] --> APP[modules / application]
  APP --> DOMAIN[modules / domain]
  INFRA[infrastructure adapters] --> APP
  INFRA --> DOMAIN
  MCP[mcp adapter] --> APP
  EXEC[execution adapters] --> APP
  GATEWAYS[tool and model gateways] --> DOMAIN
  SHARED[shared contracts] --> API
  SHARED --> APP
  SHARED --> EXEC
```

Rules:
- Domain code must not import FastAPI, SQLAlchemy or provider SDKs.
- Application services depend on domain abstractions and ports.
- Infrastructure implements ports.
- API and MCP are inbound adapters.
- Avoid circular module dependencies; cross-module calls use explicit application contracts.
