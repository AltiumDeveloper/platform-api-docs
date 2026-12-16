---
title: "DesPartComponentRevisionUsage"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-revision-usage"
bounded_context: "Library Management"
kind: "objects"
experimental: false
deprecated: false
---

# DesPartComponentRevisionUsage

Represents a usage of a part in a component revision.

### Member Of

[`DesPartComponentUsagesConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-usages-connection.md) object · [`DesPartComponentUsagesEdge`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-component-usages-edge.md) object · [`DesPartTopComponentUsages`](https://altiumdeveloper.github.io/platform-api-docs/reference/library-management/types/objects/des-part-top-component-usages.md) object

```graphql
type DesPartComponentRevisionUsage {
  componentRevisionId: ID!
  partChoiceIds: [String!]!
}
```

### Fields

#### `componentRevisionId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the component revision the part is used in.

#### `partChoiceIds` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The identifiers of the part choices of the component revision that are the part.
