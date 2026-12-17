---
title: "DesignDifferentialPair"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-differential-pair"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignDifferentialPair

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a differential pair and its associated positive and negative nets.

### Member Of

[`DesignSchematicNet`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) object

```graphql
type DesignDifferentialPair {
  negativeNet: DesignSchematicNet
  positiveNet: DesignSchematicNet
}
```

### Fields

#### `negativeNet` · [`DesignSchematicNet`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) object

The negative net of the pair in this schematic model.

#### `positiveNet` · [`DesignSchematicNet`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) object

The positive net of the pair in this schematic model.
