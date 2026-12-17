---
title: "DesignSchematicNetParameter"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net-parameter"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignSchematicNetParameter

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a parameter associated with a net.

### Member Of

[`DesignSchematicNet`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) object

```graphql
type DesignSchematicNetParameter {
  name: String!
  value: String
}
```

### Fields

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the parameter.

#### `value` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The value of the parameter.
