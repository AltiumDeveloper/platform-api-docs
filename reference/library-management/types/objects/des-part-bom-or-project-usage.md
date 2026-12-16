---
title: "DesPartBomOrProjectUsage"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usage"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartBomOrProjectUsage

Represents a usage of a part in a BOM, a consolidated BOM, a release of them, a project or an assembly variant.

### Member Of

[`DesPartBomOrProjectUsagesConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usages-connection.md) object · [`DesPartBomOrProjectUsagesEdge`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-or-project-usages-edge.md) object · [`DesPartTopBomOrProjectUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-top-bom-or-project-usages.md) object

```graphql
type DesPartBomOrProjectUsage {
  alternativeForElementIds: [String!]!
  alternativePartsForElementIds: [DesPartBomAlternativePartsEntry!]!
  designators: [String!]!
  elementIds: [String!]!
  entityId: ID!
  linkedComponentIds: [ID!]!
  variantId: String
}
```

### Fields

#### `alternativeForElementIds` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The identifiers of the elements the part is an alternative for.

#### `alternativePartsForElementIds` · [`[DesPartBomAlternativePartsEntry!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-bom-alternative-parts-entry.md) non-null object

The alternative parts of each element of the entity that is the part.

#### `designators` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The designators of the part in the entity.

#### `elementIds` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The identifiers of the elements of the entity that are the part.

#### `entityId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the BOM, consolidated BOM, release of them, project or assembly variant the part is used in.

#### `linkedComponentIds` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifiers of the component revisions the elements are linked to.

#### `variantId` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The identifier of the variant the part is used in. `null` when the usage is not of a variant.
