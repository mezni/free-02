# Class / Domain Model

```mermaid
classDiagram
  class User {
    +UUID id
    +string username
    +string password_hash
    +bool active
  }
  class Team {
    +UUID id
    +string name
  }
  class TeamMembership {
    +UUID user_id
    +UUID team_id
    +string role
  }
  class Agent {
    +UUID id
    +string name
    +UUID owner_team_id
    +string visibility
  }
  class AgentVersion {
    +UUID id
    +string version
    +string artifact_digest
    +string status
  }
  class Execution {
    +UUID id
    +UUID agent_version_id
    +UUID team_id
    +string environment
    +string status
    +string correlation_id
  }
  class Approval {
    +UUID id
    +UUID execution_id
    +string content_hash
    +string status
    +datetime expires_at
  }
  User "1" --> "*" TeamMembership
  Team "1" --> "*" TeamMembership
  Team "1" --> "*" Agent : owns
  Agent "1" --> "*" AgentVersion
  AgentVersion "1" --> "*" Execution
  Execution "1" --> "*" Approval
```

This is a conceptual model. Database normalization, additional entities, constraints and indexes
must be specified in the database design before migrations are finalized.
