---
title: "SftAIModelDeletePropertiesInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/inputs/sft-aimodel-delete-properties-input"
bounded_context: "Software"
kind: "inputs"
experimental: false
deprecated: false
---

# SftAIModelDeletePropertiesInput

### Member Of

[`sftAIModelDeleteCustomProperties`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/mutations/sft-aimodel-delete-custom-properties.md) mutation

```graphql
input SftAIModelDeletePropertiesInput {
  customPropertyNames: [String!]!
  id: ID!
}
```

### Fields

#### `customPropertyNames` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
