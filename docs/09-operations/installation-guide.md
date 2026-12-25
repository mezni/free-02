# Installation Guide

This is the baseline installation sequence; verify commands against the delivered repository.

```bash
git clone <repository-url>
cd agent-platform
cp .env.example .env
# Generate development secrets with the repository script.
uv sync
docker compose up -d
# Apply migrations using the project's configured migration command.
```

Frontend setup:
```bash
cd frontend
npm install
npm run dev
```

Use the package manager and lockfile actually selected by the project. Never use production secrets
for local development. The final guide must include supported OS versions, ports, health checks and
troubleshooting.
