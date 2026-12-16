---
title: "DesPartBomOrProjectUsagesEdge"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usages-edge"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartBomOrProjectUsagesEdge

An edge in a connection.

### Member Of

[`DesPartBomOrProjectUsagesConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usages-connection.md) object

```graphql
type DesPartBomOrProjectUsagesEdge {
  cursor: String!
  node: DesPartBomOrProjectUsage!
}
```

### Fields

#### `cursor` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

A cursor for use in pagination.

#### `node` · [`DesPartBomOrProjectUsage!`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usage.md) non-null object

The item at the end of the edge.
