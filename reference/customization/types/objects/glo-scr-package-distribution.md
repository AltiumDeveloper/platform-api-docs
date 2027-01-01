---
title: "GloScrPackageDistribution"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-package-distribution"
bounded_context: "Customization"
kind: "objects"
experimental: false
deprecated: false
---

# GloScrPackageDistribution

### Member Of

[`GloScrPackage`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-package.md) object

```graphql
type GloScrPackageDistribution {
  name: String!
  requiresDist: [String!]!
  requiresPython: String
  shadowedByRunnerVersion: String
  summary: String
  version: String!
}
```

### Fields

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `requiresDist` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `requiresPython` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

#### `shadowedByRunnerVersion` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Version of the distribution with the same name that the script runner provides. When set, scripts always import the runner's version and never this one.

#### `summary` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

#### `version` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar
