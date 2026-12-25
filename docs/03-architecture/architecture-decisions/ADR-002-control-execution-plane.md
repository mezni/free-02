# ADR — Control Plane and Execution Plane

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Separate trusted governance/control functions from untrusted agent workloads.

## Decision drivers
Security isolation, independent scaling, traceability.

## Considered options
Run agents in-process; separate microservices for every module.

## Decision
Control Plane schedules isolated agent execution through a dispatcher/runtime boundary.

## Consequences
Adds runtime operations; isolation strength must be validated.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
