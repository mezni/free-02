# Business Context

## Context
The platform sits between developer experiences and enterprise agent implementations. It is a
governed capability plane rather than a replacement for existing developer tools.

## External actors and systems
- Developers using VS Code and GitHub Copilot.
- Portal users.
- Git repositories and enterprise standards repositories.
- Approved model providers.
- Enterprise APIs and business applications.
- Identity provider (native MVP authentication; enterprise OIDC/Entra adapter may follow).
- OCI image registry and artifact storage in later delivery stages.

## Build / Buy / Extend
Before implementing a capability, compare native GitHub capabilities, existing SI tools and
platform extensions. Prefer extending native capabilities where they satisfy the requirement.
