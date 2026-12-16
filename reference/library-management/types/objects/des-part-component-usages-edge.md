---
title: "DesPartComponentUsagesEdge"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-usages-edge"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartComponentUsagesEdge

An edge in a connection.

### Member Of

[`DesPartComponentUsagesConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-usages-connection.md) object

```graphql
type DesPartComponentUsagesEdge {
  cursor: String!
  node: DesPartComponentRevisionUsage!
}
```

### Fields

#### `cursor` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

A cursor for use in pagination.

#### `node` · [`DesPartComponentRevisionUsage!`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-revision-usage.md) non-null object

The item at the end of the edge.
