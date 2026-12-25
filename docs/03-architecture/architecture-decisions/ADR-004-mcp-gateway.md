# ADR — MCP Gateway

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Developers need a standard way to discover and invoke platform agents from Copilot/VS Code.

## Decision drivers
Developer experience, contract reuse, identity propagation.

## Considered options
IDE-specific plugins; direct agent access.

## Decision
Expose platform capabilities through an MCP adapter backed by platform application services.

## Consequences
MCP transport/authentication details and client compatibility require validation.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
