---
title: "SftSoftwareCreateProjectPropertiesPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-software-create-project-properties-payload"
bounded_context: "Software"
kind: "objects"
experimental: false
deprecated: false
---

# SftSoftwareCreateProjectPropertiesPayload

### Returned By

[`sftSoftwareCreateProjectCustomProperties`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/mutations/sft-software-create-project-custom-properties.md) mutation

```graphql
type SftSoftwareCreateProjectPropertiesPayload {
  customProperties: [SftSoftwareProjectCustomProperty!]!
  id: ID!
}
```

### Fields

#### `customProperties` · [`[SftSoftwareProjectCustomProperty!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-software-project-custom-property.md) non-null object

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
