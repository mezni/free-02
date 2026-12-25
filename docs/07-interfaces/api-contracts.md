# API Contracts

## Contract conventions
- JSON request/response bodies.
- Explicit schema validation.
- Stable error codes and correlation ID.
- Pagination for collections.
- UTC timestamps in ISO 8601 format.
- Idempotency key for retriable operations with side effects.
- Authorization enforced server-side for every resource.

## Example error envelope (proposed)
```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "The requested operation is not permitted.",
    "correlation_id": "..."
  }
}
```

Generate and validate OpenAPI from FastAPI; avoid maintaining divergent hand-written schemas.
