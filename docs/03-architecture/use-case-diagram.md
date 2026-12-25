# Use Case Diagram

```mermaid
flowchart LR
  Dev[Developer]
  Owner[Agent Owner]
  Lead[Team Lead]
  Approver[Approver]
  Admin[Platform Admin]
  Auditor[Security Auditor]
  Dev --> UC1((Discover agents))
  Dev --> UC2((Invoke agent))
  Dev --> UC3((Read execution))
  Owner --> UC4((Register and version agent))
  Owner --> UC5((Publish agent))
  Lead --> UC6((Manage team access))
  Approver --> UC7((Approve sensitive action))
  Admin --> UC8((Configure platform))
  Auditor --> UC9((Inspect audit evidence))
  Auditor --> UC10((Review policy decisions))
```
