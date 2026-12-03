---
title: "SupEvalKitUpsertProjectSourceFileInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-upsert-project-source-file-input"
bounded_context: "Supply"
kind: "inputs"
experimental: false
deprecated: false
---

# SupEvalKitUpsertProjectSourceFileInput

The zip file of a project source and, optionally, the file service region that holds it.

### Member Of

[`SupEvalKitUpsertCompatibleEvalKitProjectSourceInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-upsert-compatible-eval-kit-project-source-input.md) input

```graphql
input SupEvalKitUpsertProjectSourceFileInput {
  fileId: String!
  fileName: String!
  fileServiceRegion: String
  fileType: String!
}
```

### Fields

#### `fileId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The nexar file service identifier of the file.

#### `fileName` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The file’s name with extension included (e.g., example.json, image.jpg).

#### `fileServiceRegion` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Optional name of the Nexar file service region (workspace location) that holds the file. When omitted, the default region selection is used.

#### `fileType` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The type of the file.
