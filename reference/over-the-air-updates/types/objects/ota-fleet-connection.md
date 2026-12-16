---
title: "OtaFleetConnection"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-connection"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaFleetConnection

A connection to a list of OTA fleets.

### Returned By

[`ota.fleet.list`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/list.md) query

```graphql
type OtaFleetConnection {
  edges: [OtaFleetEdge!]
  nodes: [OtaFleet!]
  pageInfo: PageInfo!
  totalCount: Int!
}
```

### Fields

#### `edges` · [`[OtaFleetEdge!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-edge.md) list object

A list of edges.

#### `nodes` · [`[OtaFleet!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) list object

A flattened list of the nodes.

#### `pageInfo` · [`PageInfo!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/objects/page-info.md) non-null object

Information to aid in pagination.

#### `totalCount` · [`Int!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) non-null scalar

The total number of fleets matching the criteria.
