---
title: "OtaPackage"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaPackage

One version of a software package registered for OTA deployment. Packages sharing a name are versions of the same package.

### Common Data Model

- [Package](https://w3id.org/altium/cdm/ota/Package) — Package represents one version of a software package registered for OTA deployment. A package is identified by its name and version; the version list of a package is the set of packages sharing the same name.

  - IRI: [`https://w3id.org/altium/cdm/ota/Package`](https://w3id.org/altium/cdm/ota/Package)
  - GRID: `grid:workspace:{workspace-id}:ota:package/{id}`

### Returned By

[`ota.package.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/by-id.md) query · [`ota.package.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/by-ids.md) query

### Member Of

[`OtaDeploymentAssignment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-assignment.md) object · [`OtaDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device.md) object · [`OtaPackageConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-connection.md) object · [`OtaPackageCreatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-create-payload.md) object · [`OtaPackageEdge`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-edge.md) object

```graphql
type OtaPackage {
  createdAt: DateTime
  description: String
  hardwareIds: [String!]
  hashes: [OtaPackageHash!]
  id: ID!
  name: String!
  size: Long
  version: String!
}
```

### Fields

#### `createdAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the package was registered, in UTC.

#### `description` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The optional description of the package version.

#### `hardwareIds` · [`[String!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) list scalar

The hardware identifiers of the ECU types compatible with the package, matched against the hardware identifiers reported by the ECUs of the target devices.

#### `hashes` · [`[OtaPackageHash!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-hash.md) list object

The checksums of the package binary.

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The unique identifier of the package.

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the package. Packages sharing a name are versions of the same package.

#### `size` · [`Long`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/long.md) scalar

The size of the package binary in bytes.

#### `version` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The version identifier assigned to the package.
