---
title: "DesPartBomOrProjectUsagesConnection"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usages-connection"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartBomOrProjectUsagesConnection

A connection to a list of items.

### Returned By

[`desPartBomOrProjectUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-bom-or-project-usages.md) query

```graphql
type DesPartBomOrProjectUsagesConnection {
  edges: [DesPartBomOrProjectUsagesEdge!]
  nodes: [DesPartBomOrProjectUsage!]
  pageInfo: PageInfo!
}
```

### Fields

#### `edges` · [`[DesPartBomOrProjectUsagesEdge!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usages-edge.md) list object

A list of edges.

#### `nodes` · [`[DesPartBomOrProjectUsage!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usage.md) list object

A flattened list of the nodes.

#### `pageInfo` · [`PageInfo!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/objects/page-info.md) non-null object

Information to aid in pagination.
