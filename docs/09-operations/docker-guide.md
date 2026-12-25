# Docker Guide

Docker Compose is the local development baseline. Keep the first topology small: API, PostgreSQL
and frontend development process; add agent runtime services only when the relevant MVP requires
them.

Operational requirements:
- Pin image versions; avoid `latest` for reproducible builds.
- Use health checks and dependency readiness.
- Persist database data in a named volume.
- Avoid publishing database ports unnecessarily.
- Run containers as non-root where feasible.
- Do not mount Docker socket into agent workloads.
- Keep secrets out of image layers and committed compose files.
