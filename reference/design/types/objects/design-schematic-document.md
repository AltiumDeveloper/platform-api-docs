---
title: "DesignSchematicDocument"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-document"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignSchematicDocument

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents a schematic document in the design.

### Member Of

[`DesignComponent`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-component.md) object · [`DesignData`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-data.md) object · [`DesignSchematicDocument`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-document.md) object · [`DesignSchematicPin`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-pin.md) object

```graphql
type DesignSchematicDocument {
  documentId: String!
  fileName: String!
  parentDocuments: [DesignSchematicDocument!]!
}
```

### Fields

#### `documentId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The identifier of the schematic document.

#### `fileName` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The file name of the schematic document.

#### `parentDocuments` · [`[DesignSchematicDocument!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-document.md) non-null object

The logical parent documents found in this design, in source order.
