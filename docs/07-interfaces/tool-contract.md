# Tool Contract

A tool definition should include:
- Stable tool and connector identifier.
- Version and operation name.
- Input and output JSON schemas.
- Required resource scope.
- Side-effect classification (read/write/destructive).
- Timeout and quota policy.
- Credential reference requirements.
- Audit classification.

The gateway must authorize each invocation and validate arguments independently of agent prompts.
