---
title: "DesPartTopComponentUsages"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-top-component-usages"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartTopComponentUsages

Represents the most relevant usages of a part in component revisions. Use the [`desPartComponentUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-component-usages.md) query to get all of them.

### Member Of

[`DesPartUsedBy`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-used-by.md) object

```graphql
type DesPartTopComponentUsages {
  hasMore: Boolean!
  usages: [DesPartComponentRevisionUsage!]!
}
```

### Fields

#### `hasMore` · [`Boolean!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) non-null scalar

Whether the part has more usages than these. Use the [`desPartComponentUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-component-usages.md) query to get all of them.

#### `usages` · [`[DesPartComponentRevisionUsage!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-revision-usage.md) non-null object

The usages, the most relevant first.
