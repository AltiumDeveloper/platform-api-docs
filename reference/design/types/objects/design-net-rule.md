---
title: "DesignNetRule"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-net-rule"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignNetRule

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a rule associated with a net.

### Member Of

[`DesignSchematicNet`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) object

```graphql
type DesignNetRule {
  attributes: [DesignNetRuleAttribute!]!
  name: String!
}
```

### Fields

#### `attributes` · [`[DesignNetRuleAttribute!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-net-rule-attribute.md) non-null object

The collection of attributes associated with the rule.

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the net rule.
