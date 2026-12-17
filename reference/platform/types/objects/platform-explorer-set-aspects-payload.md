---
title: "PlatformExplorerSetAspectsPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-explorer-set-aspects-payload"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformExplorerSetAspectsPayload

### Returned By

[`platformExplorerSetAspects`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-explorer-set-aspects.md) mutation

```graphql
type PlatformExplorerSetAspectsPayload {
  entityId: ID!
}
```

### Fields

#### `entityId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

GRID of the entity whose aspects were set.
