---
title: "OtaFleetListInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-list-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaFleetListInput

Filter criteria for listing OTA fleets.

### Member Of

[`ota.fleet.list`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/list.md) query

```graphql
input OtaFleetListInput {
  nameContains: String
}
```

### Fields

#### `nameContains` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns fleets whose name contains the given text.
