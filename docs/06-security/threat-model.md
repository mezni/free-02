# Threat Model

## Assets
Credentials, signing keys, agent artifacts, source code, enterprise data, execution results,
approval evidence, policy configuration and audit records.

## Threat actors
Malicious or compromised user, compromised agent, malicious prompt/document, compromised
connector, external attacker and over-privileged operator.

## Key threats and mitigations
| Threat | Mitigation |
|---|---|
| Cross-team data access | Team-scoped queries, policy checks, negative isolation tests |
| Forged identity/team claims | Validate signed credentials; derive team memberships server-side |
| Prompt injection | Treat retrieved content as untrusted data; tool policy outside prompt |
| Agent privilege escalation | Agent manifest cannot grant permission; gateway authorization |
| Secret exfiltration | Secret references, scoped short-lived credentials, redaction |
| Runtime escape / abuse | Isolated workload, resource limits, restricted filesystem/network |
| Replay or duplicate write | Idempotency keys, approval hash binding, reauthorization |
| Artifact tampering | Immutable digest, signature/provenance validation |
| Audit tampering | Restricted append-only path, integrity and retention controls |
| Denial of service | Rate limits, quotas, timeouts and bounded concurrency |

Perform STRIDE or equivalent structured threat analysis for each major trust boundary before production.
