---
title: "OtaDeploymentCreateForDeviceError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-device-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaDeploymentCreateForDeviceError

Errors that may occur when creating an OTA deployment for a single device.

### Member Of

[`OtaDeploymentCreateForDevicePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-create-for-device-payload.md) object

```graphql
union OtaDeploymentCreateForDeviceError = OtaNotFoundError | OtaValidationError | OtaVersionDowngradeError | OtaIncompatibleHardwareError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.

#### [`OtaValidationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-validation-error.md) object

An error that occurs when an OTA input fails validation.

#### [`OtaVersionDowngradeError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-version-downgrade-error.md) object

No longer returned; kept for schema compatibility.

#### [`OtaIncompatibleHardwareError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-incompatible-hardware-error.md) object

An error that occurs when a package is not compatible with the target hardware.
