---
title: "OtaDeploymentAssignmentInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-assignment-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaDeploymentAssignmentInput

A package to assign to the ECUs with a given hardware identifier.

### Member Of

[`OtaDeploymentCreateForDeviceInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-create-for-device-input.md) input · [`OtaDeploymentCreateForFleetInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-create-for-fleet-input.md) input

```graphql
input OtaDeploymentAssignmentInput {
  hardwareId: String
  packageId: ID!
}
```

### Fields

#### `hardwareId` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The hardware identifier of the target ECUs. When omitted, it is resolved from the hardware identifiers of the package, which must then list at least one.

#### `packageId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the package to install.
