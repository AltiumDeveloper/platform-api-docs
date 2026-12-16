---
title: "OtaDeploymentCreateForDevicePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-create-for-device-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeploymentCreateForDevicePayload

The result of creating an OTA deployment for a single device.

### Returned By

[`otaDeploymentCreateForDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-create-for-device.md) mutation

```graphql
type OtaDeploymentCreateForDevicePayload {
  deployment: OtaDeployment
  errors: [OtaDeploymentCreateForDeviceError!]
}
```

### Fields

#### `deployment` · [`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) object

The created deployment.

#### `errors` · [`[OtaDeploymentCreateForDeviceError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-device-error.md) list union

Errors that occurred during the operation.
