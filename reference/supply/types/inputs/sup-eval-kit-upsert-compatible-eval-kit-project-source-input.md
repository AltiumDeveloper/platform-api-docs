---
title: "SupEvalKitUpsertCompatibleEvalKitProjectSourceInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-upsert-compatible-eval-kit-project-source-input"
bounded_context: "Supply"
kind: "inputs"
experimental: false
deprecated: false
---

# SupEvalKitUpsertCompatibleEvalKitProjectSourceInput

A project source to insert or update.

### Member Of

[`SupEvalKitUpsertCompatibleEvalKitProjectSourcesInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-upsert-compatible-eval-kit-project-sources-input.md) input

```graphql
input SupEvalKitUpsertCompatibleEvalKitProjectSourceInput {
  artifactVersion: String!
  commitSha: String
  family: SupSoftwareProjectEvalKitProjectSourceDeviceFamily!
  framework: SupSoftwareProjectEvalKitProjectSourceFramework!
  reference: String
  sourceFile: SupEvalKitUpsertProjectSourceFileInput!
  toolchain: String!
  toolchainVersion: String!
  type: SupSoftwareProjectEvalKitProjectSourceType!
}
```

### Fields

#### `artifactVersion` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The artifact version, e.g. fsp\_6.4.0. It is not used to find an existing project source: a different version updates it.

#### `commitSha` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Optional commit SHA of the project source.

#### `family` · [`SupSoftwareProjectEvalKitProjectSourceDeviceFamily!`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-software-project-eval-kit-project-source-device-family.md) non-null enum

The device family of the project source.

#### `framework` · [`SupSoftwareProjectEvalKitProjectSourceFramework!`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-software-project-eval-kit-project-source-framework.md) non-null enum

The driver framework of the project source.

#### `reference` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Optional label returned unchanged with the result of this project source. A GUID is recommended. Must be unique within the request.

#### `sourceFile` · [`SupEvalKitUpsertProjectSourceFileInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-upsert-project-source-file-input.md) non-null input

The zip file of the project source. It must contain a .project file (its name is used as the project name) and a configuration.xml file.

#### `toolchain` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The toolchain name, as listed by the toolchains query. Names are not case-sensitive.

#### `toolchainVersion` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The supported version string from the toolchain catalog. Must belong to the selected toolchain.

#### `type` · [`SupSoftwareProjectEvalKitProjectSourceType!`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-software-project-eval-kit-project-source-type.md) non-null enum

The project source type. CMAKE and RASC\_CMAKE identify the same project source. E2STUDIO is deprecated but still accepted.
