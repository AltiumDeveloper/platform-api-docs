---
title: "DesignSchematicPin"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-pin"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignSchematicPin

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a pin on a component or part.

### Member Of

[`DesignComponent`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component.md) object · [`DesignSchematicNet`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) object

```graphql
type DesignSchematicPin {
  component: DesignComponent
  description: String
  designator: String
  direction: String
  document: DesignSchematicDocument!
  electricalType: String
  fullName: String
  functions: [String!]
  isNoConnect: Boolean
  name: String
  net: DesignSchematicNet
  number: String
  parameters: [DesignPinParameter!]!
  pinId: String!
  propagationDelay: Float
}
```

### Fields

#### `component` · [`DesignComponent`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component.md) object

The component that owns this pin in this schematic model, or null when unresolved.

#### `description` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The description of the pin.

#### `designator` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The owning component's physical designator, falling back to its logical designator.

#### `direction` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The semantic direction derived from the pin's electrical type.

#### `document` · [`DesignSchematicDocument!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-document.md) non-null object

The schematic document that contains this pin.

#### `electricalType` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The electrical type of the pin.

#### `fullName` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The full name of the pin.

#### `functions` · [`[String!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) list scalar

The electrical type of the pin.

#### `isNoConnect` · [`Boolean`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) scalar

Whether the pin is explicitly unconnected, or null when the source does not provide this information.

#### `name` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The name of the pin.

#### `net` · [`DesignSchematicNet`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-net.md) object

The connected net in this schematic model, or null when unresolved.

#### `number` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The number of the pin.

#### `parameters` · [`[DesignPinParameter!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-pin-parameter.md) non-null object

The parameters associated with this pin.

#### `pinId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The unique identifier of the pin.

#### `propagationDelay` · [`Float`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/float.md) scalar

The propagation delay of the pin.
