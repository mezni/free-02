# ADR — Agent as Code

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Agent definitions need repeatable, reviewable and versioned packaging.

## Decision drivers
Reviewability, portability, reproducibility.

## Considered options
Database-only configuration; bespoke registration code.

## Decision
Use a validated manifest and immutable version/artifact reference.

## Consequences
Manifest is declarative only and cannot grant permissions.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
