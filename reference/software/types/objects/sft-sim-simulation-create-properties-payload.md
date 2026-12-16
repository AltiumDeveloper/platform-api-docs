---
title: "SftSimSimulationCreatePropertiesPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-sim-simulation-create-properties-payload"
bounded_context: "Software"
kind: "objects"
experimental: false
deprecated: false
---

# SftSimSimulationCreatePropertiesPayload

### Returned By

[`sftSimSimulationCreateCustomProperties`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/mutations/sft-sim-simulation-create-custom-properties.md) mutation

```graphql
type SftSimSimulationCreatePropertiesPayload {
  customProperties: [SftSimSimulationCustomProperty!]!
  id: ID!
}
```

### Fields

#### `customProperties` · [`[SftSimSimulationCustomProperty!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-sim-simulation-custom-property.md) non-null object

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
