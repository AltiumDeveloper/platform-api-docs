---
title: "ota.fleet.byIds"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/by-ids"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.fleet.byIds

Returns the OTA fleets with the given identifiers, in the same order.

### Type

#### [`OtaFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) object

A named group of OTA devices managed and updated together.

```graphql
ota {
  fleet {
    byIds(
      ids: [ID!]!
    ): [OtaFleet]!
  }
}
```

### Arguments

#### `ids` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifiers of the fleets.
