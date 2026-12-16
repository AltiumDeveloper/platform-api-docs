---
title: "OtaFleetEdge"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-edge"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaFleetEdge

An edge in a connection of OTA fleets.

### Member Of

[`OtaFleetConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-connection.md) object

```graphql
type OtaFleetEdge {
  cursor: String!
  node: OtaFleet!
}
```

### Fields

#### `cursor` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

A cursor for use in pagination.

#### `node` · [`OtaFleet!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) non-null object

The item at the end of the edge.
