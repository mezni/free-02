# Local Development

## Prerequisites
- Git.
- Python 3.12 (or project-pinned version).
- `uv`.
- Node.js LTS and package manager selected by the frontend project.
- Docker Engine/Desktop with Compose.

## Setup
1. Clone repository.
2. Copy `.env.example` to `.env`.
3. Generate local secrets using the provided script; do not commit `.env`.
4. Sync Python dependencies with `uv sync`.
5. Start infrastructure with `docker compose up -d`.
6. Apply database migrations using the project migration command.
7. Start FastAPI and frontend using documented development commands.
8. Run tests and health checks.

Exact commands must be updated to match the final repository scripts and package layout.
