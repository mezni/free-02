# ADR — Persistence and Outbox

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Execution intent must not be lost between database commit and dispatch.

## Decision drivers
Reliability, traceability, retry safety.

## Considered options
In-memory queue; database polling without outbox.

## Decision
Persist state and outbox event in one transaction; consumers are idempotent.

## Consequences
At-least-once delivery is expected; exactly-once is not claimed.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
