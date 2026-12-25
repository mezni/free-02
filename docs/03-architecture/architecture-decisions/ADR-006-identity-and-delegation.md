# ADR — Identity and Delegation

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
The platform must identify the real caller and enforce least privilege.

## Decision drivers
Lightweight MVP, future enterprise SSO, auditable delegation.

## Considered options
Keycloak; shared static token; direct trust in client team claims.

## Decision
Use native application authentication for MVP behind IdentityProvider/credential abstractions; allow future OIDC/Entra adapter.

## Consequences
Secure session lifecycle, token rotation/revocation and MCP identity propagation are mandatory.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
