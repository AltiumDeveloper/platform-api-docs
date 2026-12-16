---
title: "desPartBomOrProjectUsages"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-bom-or-project-usages"
bounded_context: "Library Management"
kind: "queries"
experimental: false
deprecated: false
---

# desPartBomOrProjectUsages

Gets the usages of a part in BOMs, consolidated BOMs, their releases, projects and assembly variants, page by page, in the order of `DesPart.usedBy`.

### Type

#### [`DesPartBomOrProjectUsagesConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usages-connection.md) object

A connection to a list of items.

```graphql
desPartBomOrProjectUsages(
  after: String
  first: Int
  partId: ID!
): DesPartBomOrProjectUsagesConnection
```

### Arguments

#### `after` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The cursor to return the usages after, such as `PageInfo.endCursor` of the previous page.

#### `first` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

The maximum number of usages to return, at most 100.

#### `partId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the part.
