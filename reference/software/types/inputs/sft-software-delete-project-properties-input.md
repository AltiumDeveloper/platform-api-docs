---
title: "SftSoftwareDeleteProjectPropertiesInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/inputs/sft-software-delete-project-properties-input"
bounded_context: "Software"
kind: "inputs"
experimental: false
deprecated: false
---

# SftSoftwareDeleteProjectPropertiesInput

### Member Of

[`sftSoftwareDeleteProjectCustomProperties`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/mutations/sft-software-delete-project-custom-properties.md) mutation

```graphql
input SftSoftwareDeleteProjectPropertiesInput {
  customPropertyNames: [String!]!
  id: ID!
}
```

### Fields

#### `customPropertyNames` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
