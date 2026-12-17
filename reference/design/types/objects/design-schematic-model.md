---
title: "DesignSchematicModel"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-model"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignSchematicModel

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Member Of

[`DesignData`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-data.md) object

```graphql
type DesignSchematicModel {
  components: [DesignComponent!]!
  nets: [DesignSchematicNet!]!
}
```

### Fields

#### `components` · [`[DesignComponent!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component.md) non-null object

The components included in this schematic model.

#### `nets` · [`[DesignSchematicNet!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) non-null object

The electrical nets connecting pins in this schematic model.
