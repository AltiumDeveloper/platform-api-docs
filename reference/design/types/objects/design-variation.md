---
title: "DesignVariation"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-variation"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignVariation

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a variation applied to a component within a project variant.

### Member Of

[`DesignVariant`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-variant.md) object

```graphql
type DesignVariation {
  component: DesignComponent
  kind: String!
  noVariantComponent: DesignComponent!
}
```

### Fields

#### `component` · [`DesignComponent`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component.md) object

The component fitted at this placement in the variant, or null when not fitted.

#### `kind` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The kind of variation. Known values: NONE, NOT\_FITTED, ALTERNATE. New values may be added; clients must tolerate unknown values.

#### `noVariantComponent` · [`DesignComponent!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component.md) non-null object

The component at this placement in the base design, before applying variations.
