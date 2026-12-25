# Authentication

## MVP approach
Use native application authentication rather than introducing Keycloak. Keep it behind an
IdentityProvider abstraction so an OIDC/Entra adapter can be added later.

## Browser portal
- Username/email and password.
- Argon2id password hashing.
- Server-side session record in PostgreSQL.
- HttpOnly, Secure and SameSite cookies in HTTPS deployments.
- CSRF protection for state-changing cookie-authenticated requests.
- Session expiry, rotation and revocation.
- Login rate limiting and generic authentication errors.

## API and MCP
- Use short-lived signed credentials or an explicitly supported OAuth/OIDC flow.
- Validate signature, issuer, audience, expiry and intended scope.
- Establish the actual developer identity for MCP; never use a shared administrator token.
- Do not assume a browser cookie is automatically available to an MCP stdio process.

## Future
Implement enterprise OIDC/Entra through an adapter without changing business authorization modules.
