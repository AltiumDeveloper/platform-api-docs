---
title: "DesPartTopBomOrProjectUsages"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-top-bom-or-project-usages"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartTopBomOrProjectUsages

Represents the most relevant usages of a part in BOMs, consolidated BOMs, their releases, projects and assembly variants. Use the [`desPartBomOrProjectUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-bom-or-project-usages.md) query to get all of them.

### Member Of

[`DesPartUsedBy`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-used-by.md) object

```graphql
type DesPartTopBomOrProjectUsages {
  hasMore: Boolean!
  totalCount: Int!
  usages: [DesPartBomOrProjectUsage!]!
}
```

### Fields

#### `hasMore` · [`Boolean!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) non-null scalar

Whether the part has more usages than these. Use the [`desPartBomOrProjectUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-bom-or-project-usages.md) query to get all of them.

#### `totalCount` · [`Int!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) non-null scalar

The number of all usages of the part in BOMs, consolidated BOMs, their releases, projects and assembly variants.

#### `usages` · [`[DesPartBomOrProjectUsage!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usage.md) non-null object

The usages, the most relevant first.
