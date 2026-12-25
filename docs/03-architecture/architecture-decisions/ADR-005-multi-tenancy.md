# ADR — Multi-team Isolation

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Shared platform must serve teams without cross-team data or execution leakage.

## Decision drivers
Isolation, governance, shared agent reuse.

## Considered options
Separate deployment per team; shared unrestricted database.

## Decision
Use explicit team scope and enforce authorization at every access boundary.

## Consequences
Requires negative cross-team tests and tenant-aware queries.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
