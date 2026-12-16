---
title: "ota.fleet.byId"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/by-id"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.fleet.byId

Returns the OTA fleet with the given identifier.

### Type

#### [`OtaFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) object

A named group of OTA devices managed and updated together.

```graphql
ota {
  fleet {
    byId(
      id: ID!
    ): OtaFleet
  }
}
```

### Arguments

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the fleet.
