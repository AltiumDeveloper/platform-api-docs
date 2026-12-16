---
title: "OtaPackageConnection"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-connection"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaPackageConnection

A connection to a list of OTA packages.

### Returned By

[`ota.package.list`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/list.md) query

```graphql
type OtaPackageConnection {
  edges: [OtaPackageEdge!]
  nodes: [OtaPackage!]
  pageInfo: PageInfo!
  totalCount: Int!
}
```

### Fields

#### `edges` · [`[OtaPackageEdge!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-edge.md) list object

A list of edges.

#### `nodes` · [`[OtaPackage!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) list object

A flattened list of the nodes.

#### `pageInfo` · [`PageInfo!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/objects/page-info.md) non-null object

Information to aid in pagination.

#### `totalCount` · [`Int!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) non-null scalar

The total number of packages matching the criteria.
