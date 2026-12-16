---
title: "ota.package.list"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/list"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.package.list

Returns a page of OTA packages in the current workspace, filtered and sorted as requested.

### Type

#### [`OtaPackageConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-connection.md) object

A connection to a list of OTA packages.

```graphql
ota {
  package {
    list(
      after: String
      args: OtaPackageListInput
      before: String
      first: Int
      last: Int
      order: [OtaPackageSortInput!]
    ): OtaPackageConnection
  }
}
```

### Arguments

#### `after` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the elements in the list that come after the specified cursor.

#### `args` · [`OtaPackageListInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-package-list-input.md) input

The filter criteria.

#### `before` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the elements in the list that come before the specified cursor.

#### `first` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

Returns the first \_n\_ elements from the list.

#### `last` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

Returns the last \_n\_ elements from the list.

#### `order` · [`[OtaPackageSortInput!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-package-sort-input.md) list input

The sort order.
