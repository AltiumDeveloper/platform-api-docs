---
title: "DesignVariant"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-variant"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignVariant

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a project variant in the design.

### Member Of

[`DesignData`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-data.md) object

```graphql
type DesignVariant {
  variantId: String!
  variantName: String!
  variations: [DesignVariation!]!
}
```

### Fields

#### `variantId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The unique identifier of the variant.

#### `variantName` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the variant.

#### `variations` · [`[DesignVariation!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-variation.md) non-null object

The variations defined within this variant.
