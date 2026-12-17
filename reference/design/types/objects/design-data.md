---
title: "DesignData"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-data"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignData

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents the design data extracted from a design project.

### Returned By

[`design.designData.byDesignId`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/queries/design/design-data/by-design-id.md) query · [`design.designData.byReleaseId`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/queries/design/design-data/by-release-id.md) query · [`design.designData.byUploadId`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/queries/design/design-data/by-upload-id.md) query

```graphql
type DesignData {
  configuration: DesignConfiguration
  schematicModel(
    variantId: String
    variantName: String
  ): DesignSchematicModel
  schematics: [DesignSchematicDocument!]
  variants: [DesignVariant!]
  version: String
}
```

### Fields

#### `configuration` · [`DesignConfiguration`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-configuration.md) object

The configuration settings for the design.

#### `schematicModel` · [`DesignSchematicModel`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-model.md) object

The schematic components and nets for the selected variant. If both selectors are omitted, null, or blank, returns the base design.

##### `variantId` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The identifier of the variant to select.

##### `variantName` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The name of the variant to select.

#### `schematics` · [`[DesignSchematicDocument!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-schematic-document.md) list object

The schematic documents contained in the design.

#### `variants` · [`[DesignVariant!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-variant.md) list object

The project variants defined in the design.

#### `version` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The schema version of the stored design data.
