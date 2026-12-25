# Architecture Principles

1. Keep the Control Plane modular; do not split into microservices without a measured need.
2. Keep domain/application layers independent of infrastructure frameworks.
3. Define explicit contracts for agents, tools, events and APIs.
4. Treat agent code and runtime as untrusted workloads.
5. Authenticate first, then authorize every protected operation.
6. Keep identity, authorization and team membership as separate concepts.
7. Use least privilege and deny by default.
8. Persist execution intent reliably before dispatch.
9. Use idempotency keys for retriable side effects.
10. Never promise exactly-once processing without a proven end-to-end mechanism.
11. Keep secrets out of manifests, prompts, logs and artifacts.
12. Make audit and correlation first-class capabilities.
