# Deployment Guide

Deployment target is TBD and must be selected with client constraints. A candidate Azure target
may use managed container execution, managed PostgreSQL, private networking, managed identity,
Key Vault, blob storage and an OCI registry.

Release controls:
- Build once and promote the same immutable artifact digest.
- Run tests, security scans and evaluation gates before promotion.
- Separate environment configuration and credentials.
- Require approval for production promotion.
- Maintain rollback to a previously approved digest.
