---
title: "ota.package.byId"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/by-id"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.package.byId

Returns the OTA package with the given identifier.

### Type

#### [`OtaPackage`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) object

One version of a software package registered for OTA deployment. Packages sharing a name are versions of the same package.

```graphql
ota {
  package {
    byId(
      id: ID!
    ): OtaPackage
  }
}
```

### Arguments

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the package.
