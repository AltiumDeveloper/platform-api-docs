---
title: "SftAIModelUpdatePropertiesPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-aimodel-update-properties-payload"
bounded_context: "Software"
kind: "objects"
experimental: false
deprecated: false
---

# SftAIModelUpdatePropertiesPayload

### Returned By

[`sftAIModelUpdateCustomProperties`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/mutations/sft-aimodel-update-custom-properties.md) mutation

```graphql
type SftAIModelUpdatePropertiesPayload {
  customProperties: [SftAIModelCustomProperty!]!
  id: ID!
}
```

### Fields

#### `customProperties` · [`[SftAIModelCustomProperty!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-aimodel-custom-property.md) non-null object

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
