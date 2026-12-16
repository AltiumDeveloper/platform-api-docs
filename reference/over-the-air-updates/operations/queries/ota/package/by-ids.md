---
title: "ota.package.byIds"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/by-ids"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.package.byIds

Returns the OTA packages with the given identifiers, in the same order.

### Type

#### [`OtaPackage`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) object

One version of a software package registered for OTA deployment. Packages sharing a name are versions of the same package.

```graphql
ota {
  package {
    byIds(
      ids: [ID!]!
    ): [OtaPackage]!
  }
}
```

### Arguments

#### `ids` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifiers of the packages.
