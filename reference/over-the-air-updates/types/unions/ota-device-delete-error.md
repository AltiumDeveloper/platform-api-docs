---
title: "OtaDeviceDeleteError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-device-delete-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaDeviceDeleteError

Errors that may occur when deleting an OTA device.

### Member Of

[`OtaDeviceDeletePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-delete-payload.md) object

```graphql
union OtaDeviceDeleteError = OtaNotFoundError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.
