---
title: "DesignBooleanHeuristic"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-boolean-heuristic"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignBooleanHeuristic

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

A value inferred from schematic data, together with the confidence in that inference.

### Member Of

[`DesignComponent`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component.md) object · [`DesignSchematicNet`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) object

```graphql
type DesignBooleanHeuristic {
  confidence: String!
  value: Boolean
}
```

### Fields

#### `confidence` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Confidence in the inferred value, or UNKNOWN when unavailable. Known values: UNKNOWN, LOW, MEDIUM, HIGH. New values may be added; clients must tolerate unknown values.

#### `value` · [`Boolean`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) scalar

The inferred value, or null when it could not be determined.
