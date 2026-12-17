---
title: "DesignNetRuleAttribute"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-net-rule-attribute"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignNetRuleAttribute

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents an attribute associated with a rule.

### Member Of

[`DesignNetRule`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-net-rule.md) object

```graphql
type DesignNetRuleAttribute {
  name: String!
  value: String
}
```

### Fields

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the attribute.

#### `value` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The value of the attribute.
