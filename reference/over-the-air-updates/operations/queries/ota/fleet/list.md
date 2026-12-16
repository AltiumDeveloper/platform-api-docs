---
title: "ota.fleet.list"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/list"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: true
deprecated: false
---

# ota.fleet.list

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Returns a page of OTA fleets in the current workspace, filtered and sorted as requested.

### Type

#### [`OtaFleetConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-connection.md) object

A connection to a list of OTA fleets.

```graphql
ota {
  fleet {
    list(
      after: String
      args: OtaFleetListInput
      before: String
      first: Int
      last: Int
      orderBy: OtaFleetSortField
    ): OtaFleetConnection
  }
}
```

### Arguments

#### `after` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the elements in the list that come after the specified cursor.

#### `args` · [`OtaFleetListInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-list-input.md) input

The filter criteria.

#### `before` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the elements in the list that come before the specified cursor.

#### `first` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

Returns the first \_n\_ elements from the list.

#### `last` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

Returns the last \_n\_ elements from the list.

#### `orderBy` · [`OtaFleetSortField`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-fleet-sort-field.md) enum

The field to sort by, always in ascending order.
