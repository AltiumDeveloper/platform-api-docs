---
title: "GloScrPackage"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-package"
bounded_context: "Customization"
kind: "objects"
experimental: false
deprecated: false
---

# GloScrPackage

### Returned By

[`gloScrPackages`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/operations/queries/glo-scr-packages.md) query

### Member Of

[`GloScrUploadPackagePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-upload-package-payload.md) object

```graphql
type GloScrPackage {
  dependencyIssues: [GloScrPackageDependencyIssue!]!
  distributions: [GloScrPackageDistribution!]!
  fileName: String!
  packageId: String!
  sizeBytes: Long!
  uploadedAt: DateTime!
  uploadedBy: String!
  uploadedByName: String
}
```

### Fields

#### `dependencyIssues` · [`[GloScrPackageDependencyIssue!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-package-dependency-issue.md) non-null object

Requires-Dist entries of the package that a script run does not satisfy: missing, of an incompatible version, or not checkable. Entries whose environment marker does not apply to the runner are skipped.

#### `distributions` · [`[GloScrPackageDistribution!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-package-distribution.md) non-null object

#### `fileName` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `packageId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `sizeBytes` · [`Long!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/long.md) non-null scalar

#### `uploadedAt` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

#### `uploadedBy` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `uploadedByName` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Name of the user who uploaded the package, as it was at upload time. Null when the user has no name.
