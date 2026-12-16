---
title: "DesPartUsedBy"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-used-by"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartUsedBy

Represents the entities a part is used in, the most relevant first: work in progress or of an applicable lifecycle state before the others, deleted ones last, the most recently modified first.

### Member Of

[`DesPart`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part.md) object

```graphql
type DesPartUsedBy {
  bomOrProjectUsages: DesPartTopBomOrProjectUsages!
  componentUsages: DesPartTopComponentUsages!
}
```

### Fields

#### `bomOrProjectUsages` · [`DesPartTopBomOrProjectUsages!`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-top-bom-or-project-usages.md) non-null object

The most relevant usages of the part in BOMs, consolidated BOMs, their releases, projects and assembly variants. Use the [`desPartBomOrProjectUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-bom-or-project-usages.md) query to get all of them.

#### `componentUsages` · [`DesPartTopComponentUsages!`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-top-component-usages.md) non-null object

The most relevant usages of the part in component revisions. Use the [`desPartComponentUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/operations/queries/des-part-component-usages.md) query to get all of them.
