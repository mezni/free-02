# ADR — Modular Monolith

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Keep Control Plane capabilities in a modular monolith initially.

## Decision drivers
Lower operational complexity; explicit module boundaries; easier MVP delivery.

## Considered options
Microservices now; serverless functions; monolith without boundaries.

## Decision
Adopt a modular monolith with domain/application/infrastructure/presentation boundaries.

## Consequences
Requires dependency rules and module-level tests; split only when scale or ownership justifies it.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
