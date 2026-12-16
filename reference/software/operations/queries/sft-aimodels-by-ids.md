---
title: "sftAIModelsByIds"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-aimodels-by-ids"
bounded_context: "Software"
kind: "queries"
experimental: false
deprecated: false
---

# sftAIModelsByIds

Gets AI models by identifiers.

### Type

#### [`SftAIModel`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-aimodel.md) object

```graphql
sftAIModelsByIds(
  ids: [ID!]!
): [SftAIModel!]!
```

### Arguments

#### `ids` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
