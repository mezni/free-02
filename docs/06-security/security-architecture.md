# Security Architecture

## Security objectives
Confidentiality, integrity, availability, least privilege, tenant isolation, accountability and
safe operation of untrusted agent workloads.

## Control layers
1. Identity: validate credentials and construct trusted principal.
2. Authorization: deny by default; evaluate subject, agent, action, resource, team and environment.
3. Catalog governance: ownership, immutable versions and publication controls.
4. Execution isolation: resource, filesystem, process and network boundaries.
5. Gateways: enforce tool/model access and audit every operation.
6. Secrets: references only in manifests; retrieve short-lived credentials at runtime.
7. Data: encryption in transit/at rest, access control, minimization and retention.
8. Audit: record sensitive decisions without secret values.
9. Supply chain: dependency and image scanning, provenance and digest pinning.

## MVP security baseline
Native auth, Argon2id password hashing, secure HttpOnly cookies for browser sessions, CSRF
protection, short-lived signed API tokens where needed, rate limiting, secure secret generation,
deny-by-default authorization and negative security tests.
