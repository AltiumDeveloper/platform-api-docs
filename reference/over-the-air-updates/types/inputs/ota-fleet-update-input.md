---
title: "OtaFleetUpdateInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-update-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaFleetUpdateInput

Input for updating an OTA fleet.

### Member Of

[`otaFleetUpdate`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-update.md) mutation

```graphql
input OtaFleetUpdateInput {
  id: ID!
  name: String!
}
```

### Fields

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the fleet to update.

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The new name of the fleet.
