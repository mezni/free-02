# MVP 1 Security Notes

- Authentication and authorization are distinct concerns.
- Passwords are hashed using Argon2id via pwdlib; plaintext passwords are never stored.
- JWT signing key must be replaced outside local development; access tokens expire quickly.
- Backend protected routes require a bearer token. Frontend route visibility is not authorization.
- API CORS origins are explicitly configured.
- Seed credentials are local-only and intentionally documented for developer convenience.
- No secret values belong in Git. `.env` is ignored; `.env.example` contains placeholders/default local values.
- Initial RBAC is intentionally small. Do not treat the current policy helper as a complete enterprise policy engine.
- Before production: add refresh-token/session lifecycle, rate limiting, lockout/brute-force controls,
  CSRF-safe cookie strategy if using browser cookies, MFA/OIDC, security headers, audit events,
  secrets management, tenant isolation tests, dependency scanning and a reviewed threat model.
