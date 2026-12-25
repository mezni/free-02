# Agent Contract

## Manifest (illustrative)
```yaml
apiVersion: platform.example/v1
kind: Agent
metadata:
  name: code-review
  version: 0.1.0
  ownerTeam: backend
spec:
  description: Reviews code changes against approved standards.
  inputSchema: schemas/input.json
  outputSchema: schemas/output.json
  requiredTools:
    - github.pull_request.read
  resourceLimits:
    timeoutSeconds: 120
```

This is illustrative, not a finalized schema. `ownerTeam` is metadata to validate against authenticated
ownership context, not an authorization claim. `requiredTools` declares requirements only; it does
not grant permission. Grants are managed separately by platform governance.
