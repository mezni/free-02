# Secrets Generation

Generate cryptographically random development-only secrets with an operating-system CSPRNG.
Do not hardcode secrets in source code, Docker Compose or committed environment files.

Example local generation (review before use):
```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Store values in an ignored `.env` file or Docker secrets for local use. Use distinct keys by purpose
and environment. Document rotation and revocation. Production should use a managed secret provider
and managed identities where available.
