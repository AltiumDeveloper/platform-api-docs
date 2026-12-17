---
title: "DesignComponentParameter"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component-parameter"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignComponentParameter

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a parameter associated with a component.

### Member Of

[`DesignComponent`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component.md) object

```graphql
type DesignComponentParameter {
  name: String!
  value: String
}
```

### Fields

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the parameter.

#### `value` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The value of the parameter.
