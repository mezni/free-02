# Secrets Management

## Rules
- No secret values in `agent.yaml`, source control, prompts, logs or ordinary artifacts.
- Manifests contain secret references only.
- Resolve secrets at runtime through a SecretProvider abstraction.
- Scope credentials to team, agent, environment and operation.
- Prefer managed identity or short-lived tokens over static credentials.
- Support rotation without changing agent definitions.
- Audit secret access metadata without recording secret values.
- Use Docker secrets or a secure local development mechanism for local MVP; use a managed vault
  such as Azure Key Vault for an Azure deployment after validating client requirements.
