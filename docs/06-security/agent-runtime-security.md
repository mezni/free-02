# Agent Runtime Security

- Execute agent code outside the trusted API process.
- Enforce CPU, memory, wall-clock and concurrency limits.
- Use non-root identity and read-only filesystem where possible.
- Restrict network egress; route enterprise access through gateways.
- Do not mount host Docker socket or broad host paths.
- Provide only scoped inputs and temporary credentials.
- Validate output against declared schemas.
- Capture runtime image digest and agent version.
- Treat local development execution as weaker isolation than production sandboxing.
