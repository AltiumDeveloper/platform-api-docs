---
title: "OtaPackageCreateInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-package-create-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaPackageCreateInput

Input for registering a new OTA package.

### Member Of

[`otaPackageCreate`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-package-create.md) mutation

```graphql
input OtaPackageCreateInput {
  description: String
  fileId: String!
  hardwareIds: [String!]!
  name: String!
  version: String!
}
```

### Fields

#### `description` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The optional description of the package version.

#### `fileId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The Nexar file service identifier of the uploaded package binary.

#### `hardwareIds` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The hardware identifiers of the ECUs compatible with the package. Exactly one is currently supported.

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the package, up to 127 ASCII letters, digits, underscores, periods, or hyphens.

#### `version` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The version of the package, up to 64 characters: letters and digits, separated by periods (.) or underscores (\_).
