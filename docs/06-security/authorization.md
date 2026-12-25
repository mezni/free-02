# Authorization Model

## Concepts
- Subject: authenticated user or service identity.
- Team: server-resolved membership and scope.
- Agent: published agent and approved grants.
- Action: discover, invoke, read, publish, administer or execute tool.
- Resource: repository, project, record or other target.
- Environment: LOCAL, DEV, TEST or PROD.

## Decision
Effective access is constrained by:
`subject rights ∩ approved agent grants ∩ resource scope ∩ environment policy`

## Rules
- Deny by default.
- Discovery visibility is not execution authorization.
- Client-supplied team IDs are selectors, not proof of membership.
- Authorize every tool operation, not just agent invocation.
- Reauthorize after approval and before resuming a sensitive action.
- Record allow/deny decisions with policy version and correlation ID.
