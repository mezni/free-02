# Deployment Diagram

## Local MVP topology
```mermaid
flowchart TB
  Browser[Developer Browser] --> Frontend[Frontend Dev Server]
  VSCode[VS Code / Copilot] --> MCP[MCP stdio process]
  Frontend --> API[FastAPI Container]
  MCP --> API
  API --> PG[(PostgreSQL Container)]
  API --> LocalRuntime[Local Agent Runtime]
  LocalRuntime --> API
```

## Later production topology
A production deployment may use managed PostgreSQL, private networking, managed identity,
centralized secrets, OCI registry, object storage and isolated job/container execution. The exact
target (Azure Container Apps Jobs or Kubernetes Jobs, for example) is a deployment decision to
validate against client requirements.
