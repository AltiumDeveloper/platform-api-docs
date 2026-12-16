---
title: "OtaValidationError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-validation-error"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaValidationError

An error that occurs when an OTA input fails validation.

### Interfaces

#### [`Error`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/interfaces/error.md) interface

### Implemented By

[`OtaDeploymentCreateForDeviceError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-device-error.md) union · [`OtaDeploymentCreateForFleetError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-fleet-error.md) union · [`OtaFleetAddDevicesError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-add-devices-error.md) union · [`OtaFleetCreateError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-create-error.md) union · [`OtaFleetRemoveDevicesError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-remove-devices-error.md) union · [`OtaFleetUpdateError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-update-error.md) union · [`OtaPackageCreateError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-package-create-error.md) union

```graphql
type OtaValidationError implements Error {
  field: String!
  message: String!
}
```

### Fields

#### `field` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the input field that failed validation.

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The human-readable error message.
