---
title: "DesignSchematicNet"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignSchematicNet

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a net (electrical connection) in the design.

### Member Of

[`DesignDifferentialPair`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-differential-pair.md) object · [`DesignSchematicModel`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-model.md) object · [`DesignSchematicPin`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-pin.md) object

```graphql
type DesignSchematicNet {
  diffPair: DesignDifferentialPair
  diffPairClasses: [String!]
  isPower: DesignBooleanHeuristic!
  name: String
  netClasses: [String!]
  netId: String!
  parameters: [DesignSchematicNetParameter!]!
  pins: [DesignSchematicPin!]!
  rules: [DesignNetRule!]!
  scope: String
}
```

### Fields

#### `diffPair` · [`DesignDifferentialPair`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-differential-pair.md) object

Indicates whether the net is part of a differential pair.

#### `diffPairClasses` · [`[String!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) list scalar

The differential-pair classes resolved by the semantic library.

#### `isPower` · [`DesignBooleanHeuristic!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-boolean-heuristic.md) non-null object

Whether the net is inferred to be a power net.

#### `name` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The name of the net.

#### `netClasses` · [`[String!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) list scalar

The class of the net.

#### `netId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The generation-local identifier of this base-design net.

#### `parameters` · [`[DesignSchematicNetParameter!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net-parameter.md) non-null object

The parameters associated with the net.

#### `pins` · [`[DesignSchematicPin!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-pin.md) non-null object

The pins connected to the net.

#### `rules` · [`[DesignNetRule!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-net-rule.md) non-null object

The rules associated with the net.

#### `scope` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The scope of the net: local to a sheet, at a sheet interface, or global. Null when unavailable.
