# ADR — Enterprise Integrations

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Agents need controlled access to business systems.

## Decision drivers
Least privilege, audit, connector extensibility.

## Considered options
Direct credentials in agents; direct unrestricted SQL; gateway.

## Decision
Use Tool Gateway and connector adapters; prefer business APIs over direct database access.

## Consequences
Gateway is a security boundary and must validate every operation.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
