---
title: "OtaFleetAddDevicesError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-add-devices-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaFleetAddDevicesError

Errors that may occur when adding devices to an OTA fleet.

### Member Of

[`OtaFleetAddDevicesPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-add-devices-payload.md) object

```graphql
union OtaFleetAddDevicesError = OtaNotFoundError | OtaValidationError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.

#### [`OtaValidationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-validation-error.md) object

An error that occurs when an OTA input fails validation.
