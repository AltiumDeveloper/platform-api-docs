---
title: "SftAIModelCreatePropertiesInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/inputs/sft-aimodel-create-properties-input"
bounded_context: "Software"
kind: "inputs"
experimental: false
deprecated: false
---

# SftAIModelCreatePropertiesInput

### Member Of

[`sftAIModelCreateCustomProperties`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/mutations/sft-aimodel-create-custom-properties.md) mutation

```graphql
input SftAIModelCreatePropertiesInput {
  customProperties: [SftAIModelCustomPropertyInput!]!
  id: ID!
}
```

### Fields

#### `customProperties` · [`[SftAIModelCustomPropertyInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/inputs/sft-aimodel-custom-property-input.md) non-null input

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
