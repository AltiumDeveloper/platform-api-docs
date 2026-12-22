---
title: "SupSoftwareProjectEvalKitProjectSource"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-software-project-eval-kit-project-source"
bounded_context: "Supply"
kind: "objects"
experimental: false
deprecated: false
---

# SupSoftwareProjectEvalKitProjectSource

### Member Of

[`SupSoftwareProjectEvalKitSource`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-software-project-eval-kit-source.md) object

```graphql
type SupSoftwareProjectEvalKitProjectSource {
  artifact: SupSoftwareProjectEvalKitProjectSourceArtifact
  artifactVersion: String
  commitSha: String
  configXmlUrl: String!
  family: SupSoftwareProjectEvalKitProjectSourceDeviceFamily
  framework: SupSoftwareProjectEvalKitProjectSourceFramework
  projectSourceId: String! @deprecated
  sourceUrl: String!
  toolchain: SupEvalKitSoftwareProjectToolchain
  toolchainVersion: String
  type: SupSoftwareProjectEvalKitProjectSourceType!
  updatedAt: DateTime!
}
```

### Fields

#### `artifact` · [`SupSoftwareProjectEvalKitProjectSourceArtifact`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-software-project-eval-kit-project-source-artifact.md) object

The artifact associated with the project source.

#### `artifactVersion` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The artifact version.

#### `commitSha` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The commit SHA of the project source.

#### `configXmlUrl` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The URL of the config XML.

#### `family` · [`SupSoftwareProjectEvalKitProjectSourceDeviceFamily`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-software-project-eval-kit-project-source-device-family.md) enum

The device family of the project source.

#### `framework` · [`SupSoftwareProjectEvalKitProjectSourceFramework`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-software-project-eval-kit-project-source-framework.md) enum

The driver framework of the project source.

#### `sourceUrl` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The URL of the source.

#### `toolchain` · [`SupEvalKitSoftwareProjectToolchain`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-eval-kit-software-project-toolchain.md) object

The selected toolchain and its supported versions.

#### `toolchainVersion` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The selected toolchain version string.

#### `type` · [`SupSoftwareProjectEvalKitProjectSourceType!`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-software-project-eval-kit-project-source-type.md) non-null enum

The type of the compatible evaluation kit project source.

#### `updatedAt` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

The last updated date.

#### Deprecated

#### `projectSourceId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) **DEPRECATED** non-null scalar

> **Deprecated:** Fields play a technical role for internal uses.

The project source identifier.
