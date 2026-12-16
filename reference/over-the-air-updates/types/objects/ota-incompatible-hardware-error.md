---
title: "OtaIncompatibleHardwareError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-incompatible-hardware-error"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaIncompatibleHardwareError

An error that occurs when a package is not compatible with the target hardware.

### Interfaces

#### [`Error`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/interfaces/error.md) interface

### Implemented By

[`OtaDeploymentCreateForDeviceError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-device-error.md) union · [`OtaDeploymentCreateForFleetError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-fleet-error.md) union

```graphql
type OtaIncompatibleHardwareError implements Error {
  hardwareId: String!
  message: String!
  packageId: ID!
}
```

### Fields

#### `hardwareId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The hardware identifier the package does not support.

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The human-readable error message.

#### `packageId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the incompatible package.
