# Enterprise Agent Platform — Documentation Baseline

This repository contains the initial documentation baseline for the Enterprise Agent Platform.

## Product direction
The platform complements GitHub Copilot in VS Code. It provides governed discovery, publication,
execution, evaluation and operation of enterprise AI agents. It does not replace Copilot.

## Architecture baseline
- Modular Monolith for the Control Plane.
- Isolated agent execution boundary.
- API-first contracts and MCP integration.
- Native lightweight authentication for the initial implementation; no Keycloak.
- PostgreSQL for transactional state; object storage and OCI registry are introduced when required.
- Agent definitions declare requirements but never grant permissions.
- Effective authorization is the intersection of subject rights, approved agent grants,
  resource scope and environment policy.
- Mandatory policies cannot be disabled by prompts.
- Human approval is required for sensitive writes when policy says so.
- Retrieved documents and agent inputs are untrusted data.

## MVP roadmap
1. MVP 1 — Foundation & Portal
2. MVP 2 — Agent Registry & Execution
3. MVP 3 — Copilot Integration & Governance
4. MVP 4 — Enterprise Operations

## Status and interpretation
This is a working baseline, not evidence that features have already been implemented or tested.
Items marked **TBD**, **proposed**, or **to validate** require an explicit project decision.
The detailed API paths, schemas, retention periods, SLOs, deployment sizing and compliance
requirements must be confirmed against the target client environment.

## Navigation
- `01-product/` — product definition and scope
- `02-requirements/` — epics, stories, acceptance and traceability
- `03-architecture/` — architecture, diagrams and ADRs
- `04-design/` — portal design and screen inventory
- `05-domain-and-data/` — domain and persistence model
- `06-security/` — threat model and security controls
- `07-interfaces/` — API, MCP, agent, tool and event contracts
- `08-testing/` — validation strategy
- `09-operations/` — installation and operations
- `10-delivery/` — MVP plans and release tracking

## Documentation maintenance
Update documentation in the same change as the implementation. Every implementation step should
include automated tests, documentation updates and a suitable Git commit message.
