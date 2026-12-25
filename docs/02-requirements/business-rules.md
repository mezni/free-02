# Business Rules

1. Visibility does not imply execution permission.
2. Agent manifests declare capabilities and requirements; they cannot grant themselves permissions.
3. Mandatory policies cannot be disabled by prompts or agent instructions.
4. Effective permissions are the intersection of subject rights, approved agent grants, resource
   scope and environment constraints.
5. Sensitive writes require policy controls and may require human approval.
6. Approval binds to immutable action content (for example commit, resource and content hash).
7. Rights and resource state are revalidated before resuming an approved action.
8. Retrieved documents and source code are untrusted inputs.
9. Promotion uses the same immutable artifact digest across environments.
10. Each execution records agent/version/team/environment/correlation and applicable standards.
