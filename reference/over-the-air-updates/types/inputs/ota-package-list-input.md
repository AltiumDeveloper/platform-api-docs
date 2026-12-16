---
title: "OtaPackageListInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-package-list-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaPackageListInput

Filter criteria for listing OTA packages.

### Member Of

[`ota.package.list`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/list.md) query

```graphql
input OtaPackageListInput {
  hardwareIds: [String!]
  name: String
  nameContains: String
}
```

### Fields

#### `hardwareIds` · [`[String!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) list scalar

Returns packages compatible with any of the given hardware identifiers.

#### `name` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the versions of the package with exactly the given name.

#### `nameContains` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns packages whose name contains the given text.
