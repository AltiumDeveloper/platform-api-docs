---
title: "OtaFleetRemoveDevicesError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-remove-devices-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaFleetRemoveDevicesError

Errors that may occur when removing devices from an OTA fleet.

### Member Of

[`OtaFleetRemoveDevicesPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-remove-devices-payload.md) object

```graphql
union OtaFleetRemoveDevicesError = OtaNotFoundError | OtaValidationError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.

#### [`OtaValidationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-validation-error.md) object

An error that occurs when an OTA input fails validation.
