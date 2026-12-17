---
title: "platformExplorerSetAspects"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-explorer-set-aspects"
bounded_context: "Platform"
kind: "mutations"
experimental: false
deprecated: false
---

# platformExplorerSetAspects

Creates, updates or clears aspects of one entity. Only the system user of the workspace can call it: domain services call it under their system scope. If any aspect is invalid, nothing is written.

### Type

#### [`PlatformExplorerSetAspectsPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-explorer-set-aspects-payload.md) object

```graphql
platformExplorerSetAspects(
  input: PlatformExplorerSetAspectsInput!
): PlatformExplorerSetAspectsPayload!
```

### Arguments

#### `input` · [`PlatformExplorerSetAspectsInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-set-aspects-input.md) non-null input
