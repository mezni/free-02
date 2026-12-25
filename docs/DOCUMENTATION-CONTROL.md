# Documentation Control

## Source of truth
Product Definition, approved User Stories, Architecture Overview and accepted ADRs form the
baseline. Implementation details are authoritative only when confirmed by code, tests and generated
contracts.

## Change process
1. Identify affected requirement, architecture, API, security, test and operations documents.
2. Update them in the same pull request as the implementation.
3. Preserve decision history; supersede ADRs rather than silently rewriting material decisions.
4. Update traceability and build status.
5. Include test evidence and a suitable Git commit message.

## Status labels
- Draft: under discussion.
- Proposed: recommendation not yet approved.
- Accepted: approved baseline.
- Implemented: present in code.
- Verified: automated/manual evidence confirms behavior.

Do not use Implemented or Verified for a design-only statement.
