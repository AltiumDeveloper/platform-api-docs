---
title: "otaDeploymentCreateForDevice"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-create-for-device"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaDeploymentCreateForDevice

Creates an OTA deployment for a single device, immediately or at a scheduled date and time.

### Type

#### [`OtaDeploymentCreateForDevicePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-create-for-device-payload.md) object

The result of creating an OTA deployment for a single device.

```graphql
otaDeploymentCreateForDevice(
  input: OtaDeploymentCreateForDeviceInput!
): OtaDeploymentCreateForDevicePayload!
```

### Arguments

#### `input` · [`OtaDeploymentCreateForDeviceInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-create-for-device-input.md) non-null input

Input for creating an OTA deployment for a single device.
