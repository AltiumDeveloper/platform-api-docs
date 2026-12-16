---
title: "OtaDeploymentCreateForFleetError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-fleet-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaDeploymentCreateForFleetError

Errors that may occur when creating an OTA deployment for a fleet.

### Member Of

[`OtaDeploymentCreateForFleetPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-create-for-fleet-payload.md) object

```graphql
union OtaDeploymentCreateForFleetError = OtaNotFoundError | OtaValidationError | OtaIncompatibleHardwareError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.

#### [`OtaValidationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-validation-error.md) object

An error that occurs when an OTA input fails validation.

#### [`OtaIncompatibleHardwareError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-incompatible-hardware-error.md) object

An error that occurs when a package is not compatible with the target hardware.
