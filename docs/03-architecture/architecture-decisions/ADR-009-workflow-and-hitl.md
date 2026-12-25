# ADR — Workflow and HITL

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Long-running multi-step operations need persisted state and approval pauses.

## Decision drivers
Durability, audit, no compute held during approval.

## Considered options
In-memory orchestration; durable workflow engine.

## Decision
Start with a simple persisted workflow model; evaluate Temporal only when durable complexity warrants it.

## Consequences
Resume requires hash binding, authorization revalidation and idempotency.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
