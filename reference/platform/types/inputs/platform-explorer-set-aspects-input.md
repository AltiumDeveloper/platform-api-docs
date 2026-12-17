---
title: "PlatformExplorerSetAspectsInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-set-aspects-input"
bounded_context: "Platform"
kind: "inputs"
experimental: false
deprecated: false
---

# PlatformExplorerSetAspectsInput

### Member Of

[`platformExplorerSetAspects`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-explorer-set-aspects.md) mutation

```graphql
input PlatformExplorerSetAspectsInput {
  aspects: [PlatformExplorerAspectInput!]!
  entityId: ID!
}
```

### Fields

#### `aspects` · [`[PlatformExplorerAspectInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-aspect-input.md) non-null input

The aspects to set, at least one, each key once. Aspects that are not listed stay as they are.

#### `entityId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

GRID of an entity of the current workspace, e.g. grid:workspace:\<tenant id>:procurement:costed-bom/\<BOM id>.
