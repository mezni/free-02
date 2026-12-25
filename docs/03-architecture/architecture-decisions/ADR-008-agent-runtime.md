# ADR — Agent Runtime

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Agent code must execute outside trusted API process.

## Decision drivers
Isolation, resource limits, independent packaging.

## Considered options
In-process execution; isolated container/job runtime.

## Decision
Use a runtime adapter with a local development implementation and OCI isolation as the target.

## Consequences
Local MVP isolation is limited; production sandbox and network controls require validation.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
