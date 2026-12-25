# Configuration Guide

Configuration should be environment-driven and validated at startup.

Expected categories:
- Application environment and log level.
- Database connection.
- Session/token signing configuration.
- CORS and trusted origins.
- Runtime limits and concurrency.
- Artifact storage.
- Model provider selection and quotas.
- Observability exporters.
- Secret provider configuration.

Provide safe defaults for local development. Fail closed when required security configuration is
missing in non-development environments. Never print secret values in configuration diagnostics.
