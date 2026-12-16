---
title: "OtaPackageEdge"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-edge"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaPackageEdge

An edge in a connection of OTA packages.

### Member Of

[`OtaPackageConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-connection.md) object

```graphql
type OtaPackageEdge {
  cursor: String!
  node: OtaPackage!
}
```

### Fields

#### `cursor` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

A cursor for use in pagination.

#### `node` · [`OtaPackage!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) non-null object

The item at the end of the edge.
