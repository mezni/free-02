# Data Flow Diagrams

## Main data flow
1. Identity credential enters API/MCP boundary.
2. Identity service validates credential and resolves principal.
3. Policy engine evaluates subject, agent, action, resource, team and environment.
4. Catalog and standards services resolve immutable version references.
5. Execution metadata and dispatch intent are persisted.
6. Agent runtime receives scoped input and short-lived capability references.
7. Tools/models are accessed through gateways.
8. Output is schema-validated; artifacts are stored with access controls.
9. Status, audit and telemetry are recorded.

## Data classification
Classify data before production use: public, internal, confidential and restricted are proposed
labels. Client-specific classification, residency, retention and encryption requirements are TBD.
Do not log credentials, tokens, secret values or unnecessary source content.
