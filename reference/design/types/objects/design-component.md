---
title: "DesignComponent"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignComponent

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a component in the design.

### Member Of

[`DesignSchematicModel`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-model.md) object · [`DesignSchematicPin`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-pin.md) object · [`DesignVariation`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-variation.md) object

```graphql
type DesignComponent {
  category: DesignStringHeuristic!
  comment: String
  description: String
  designator: String
  designComponentId: String!
  document: DesignSchematicDocument!
  footprint: String
  group: DesignStringHeuristic!
  hierarchyPath: String
  isPassive: DesignBooleanHeuristic!
  libraryComponentId: ID
  libraryComponentRevisionId: ID
  mpn: String
  parameters: [DesignComponentParameter!]!
  pins: [DesignSchematicPin!]!
  pinsDefinitions: [String!]
  type: String
  value: String
}
```

### Fields

#### `category` · [`DesignStringHeuristic!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-string-heuristic.md) non-null object

The component classification resolved by the semantic model at generation time.

#### `comment` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The comment associated with the component.

#### `description` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The description of the component.

#### `designator` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The designator of the component.

#### `designComponentId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The unique identifier of the component within the design.

#### `document` · [`DesignSchematicDocument!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-document.md) non-null object

The schematic document that contains this component.

#### `footprint` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The footprint of the component.

#### `group` · [`DesignStringHeuristic!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-string-heuristic.md) non-null object

The broader group derived from the component category, such as Audio for Microphone.

#### `hierarchyPath` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The hierarchy path of the component.

#### `isPassive` · [`DesignBooleanHeuristic!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-boolean-heuristic.md) non-null object

Whether the component is inferred to be passive, with the same confidence as its category.

#### `libraryComponentId` · [`ID`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) scalar

The identifier of the library component item.

#### `libraryComponentRevisionId` · [`ID`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) scalar

The identifier of the library component revision.

#### `mpn` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The manufacturer part number resolved from parameters or the part catalog.

#### `parameters` · [`[DesignComponentParameter!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component-parameter.md) non-null object

Component and part parameters merged case-insensitively, using the first non-empty value with component parameters first.

#### `pins` · [`[DesignSchematicPin!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-pin.md) non-null object

The pins from all parts of the component.

#### `pinsDefinitions` · [`[String!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) list scalar

The pin definitions produced by the semantic library.

#### `type` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The first user-assigned component type tag retrieved from the vault.

#### `value` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The component value resolved from its parameters.
