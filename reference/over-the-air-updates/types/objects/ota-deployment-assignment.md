---
title: "OtaDeploymentAssignment"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-assignment"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeploymentAssignment

A package assigned to the ECUs with a given hardware identifier.

### Common Data Model

- [Deployment Assignment](https://w3id.org/altium/cdm/ota/DeploymentAssignment) — Deployment Assignment assigns a package to the ECUs with a given hardware identifier. Deployment requests may name packages only; the provider then resolves the hardware identifier from the package and the target device's ECUs.
  - IRI: [`https://w3id.org/altium/cdm/ota/DeploymentAssignment`](https://w3id.org/altium/cdm/ota/DeploymentAssignment)

### Member Of

[`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) object

```graphql
type OtaDeploymentAssignment {
  hardwareId: String
  package: OtaPackage!
}
```

### Fields

#### `hardwareId` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The hardware identifier of the target ECUs. When absent, the hardware identifiers of the package apply.

#### `package` · [`OtaPackage!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) non-null object

The package to install on the target ECUs.
