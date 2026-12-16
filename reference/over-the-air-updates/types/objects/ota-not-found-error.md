---
title: "OtaNotFoundError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaNotFoundError

An error that occurs when a referenced OTA resource does not exist.

### Interfaces

#### [`Error`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/interfaces/error.md) interface

### Implemented By

[`OtaDeploymentCancelError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-cancel-error.md) union · [`OtaDeploymentCreateForDeviceError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-device-error.md) union · [`OtaDeploymentCreateForFleetError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-fleet-error.md) union · [`OtaDeviceDeleteError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-device-delete-error.md) union · [`OtaFleetAddDevicesError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-add-devices-error.md) union · [`OtaFleetDeleteError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-delete-error.md) union · [`OtaFleetRemoveDevicesError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-remove-devices-error.md) union · [`OtaFleetUpdateError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-update-error.md) union · [`OtaPackageCreateError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-package-create-error.md) union · [`OtaPackageDeleteError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-package-delete-error.md) union

```graphql
type OtaNotFoundError implements Error {
  message: String!
  resourceId: ID!
}
```

### Fields

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The human-readable error message.

#### `resourceId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the resource that was not found.
