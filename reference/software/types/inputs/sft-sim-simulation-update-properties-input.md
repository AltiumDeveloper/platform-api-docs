---
title: "SftSimSimulationUpdatePropertiesInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/inputs/sft-sim-simulation-update-properties-input"
bounded_context: "Software"
kind: "inputs"
experimental: false
deprecated: false
---

# SftSimSimulationUpdatePropertiesInput

### Member Of

[`sftSimSimulationUpdateCustomProperties`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/mutations/sft-sim-simulation-update-custom-properties.md) mutation

```graphql
input SftSimSimulationUpdatePropertiesInput {
  customProperties: [SftSimSimulationCustomPropertyInput!]!
  id: ID!
}
```

### Fields

#### `customProperties` · [`[SftSimSimulationCustomPropertyInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/inputs/sft-sim-simulation-custom-property-input.md) non-null input

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
