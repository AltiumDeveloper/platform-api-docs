---
title: "GloScrPackageDependencyIssue"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-package-dependency-issue"
bounded_context: "Customization"
kind: "objects"
experimental: false
deprecated: false
---

# GloScrPackageDependencyIssue

### Member Of

[`GloScrPackage`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-package.md) object

```graphql
type GloScrPackageDependencyIssue {
  availableVersion: String
  requirement: String!
  status: GloScrPackageDependencyStatus!
}
```

### Fields

#### `availableVersion` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The version that a script run would import, if any package provides it.

#### `requirement` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The Requires-Dist entry as written in the package metadata.

#### `status` · [`GloScrPackageDependencyStatus!`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/enums/glo-scr-package-dependency-status.md) non-null enum
