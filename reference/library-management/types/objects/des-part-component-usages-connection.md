---
title: "DesPartComponentUsagesConnection"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-usages-connection"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartComponentUsagesConnection

A connection to a list of items.

### Returned By

[`desPartComponentUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-component-usages.md) query

```graphql
type DesPartComponentUsagesConnection {
  edges: [DesPartComponentUsagesEdge!]
  nodes: [DesPartComponentRevisionUsage!]
  pageInfo: PageInfo!
  totalCount: Int!
}
```

### Fields

#### `edges` · [`[DesPartComponentUsagesEdge!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-usages-edge.md) list object

A list of edges.

#### `nodes` · [`[DesPartComponentRevisionUsage!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-revision-usage.md) list object

A flattened list of the nodes.

#### `pageInfo` · [`PageInfo!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/objects/page-info.md) non-null object

Information to aid in pagination.

#### `totalCount` · [`Int!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) non-null scalar

Identifies the total count of items in the connection.
