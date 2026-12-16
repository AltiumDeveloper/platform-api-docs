---
title: "OtaVersionDowngradeError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-version-downgrade-error"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaVersionDowngradeError

No longer returned; kept for schema compatibility.

### Interfaces

#### [`Error`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/interfaces/error.md) interface

### Implemented By

[`OtaDeploymentCreateForDeviceError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-device-error.md) union

```graphql
type OtaVersionDowngradeError implements Error {
  hardwareId: String!
  installedVersion: String!
  message: String!
  requestedVersion: String!
}
```

### Fields

#### `hardwareId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The hardware identifier of the affected ECUs.

#### `installedVersion` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The version currently installed.

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The human-readable error message.

#### `requestedVersion` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The version requested by the deployment.
