# Product Definition

## Problem
Enterprise teams need reusable AI agent capabilities, but ad hoc agents can create inconsistent
security controls, duplicated engineering effort, weak ownership, limited traceability and
uncontrolled access to enterprise tools and information.

## Product
An API-first enterprise service for the discovery, development, publication, execution and
evaluation of agents. It provides lifecycle governance and controlled integration with enterprise
systems.

## Non-goals
- Replacing GitHub Copilot or the developer's IDE.
- Making a specific agent framework mandatory.
- Requiring Temporal, Kubernetes, a vector database or a full RAG stack for the first MVP.
- Treating an agent manifest or prompt as an authorization grant.
- Allowing an agent to bypass platform policies.

## Business principles
1. Keep Copilot; the platform adds governed capabilities.
2. New agents should be addable without modifying or redeploying the Control Plane when contracts
   are respected.
3. Shared agent code does not imply shared execution state or data.
4. Visibility and execution authorization are separate decisions.
5. Effective permissions are constrained by subject rights, approved agent grants, resource scope
   and environment policy.
6. Mandatory policies cannot be disabled by prompts.
7. Agents may propose actions; sensitive writes require controls and, where configured, human
   approval.
8. Promote the same immutable artifact between environments after validation.
9. Retrieved documents are untrusted and their source ACLs must be respected.
10. Correlate each execution with agent/version/team/environment/standards/artifacts.

## MVP success criterion
One team publishes an autonomous agent; another authorized team invokes it from Copilot. The
platform enforces policy, traces the execution and exposes structured results without requiring
Control Plane code changes.
