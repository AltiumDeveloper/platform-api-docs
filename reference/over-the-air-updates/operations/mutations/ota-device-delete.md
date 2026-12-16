---
title: "otaDeviceDelete"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-device-delete"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaDeviceDelete

Deletes an OTA device.

### Type

#### [`OtaDeviceDeletePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-delete-payload.md) object

The result of deleting an OTA device.

```graphql
otaDeviceDelete(
  input: OtaDeviceDeleteInput!
): OtaDeviceDeletePayload!
```

### Arguments

#### `input` · [`OtaDeviceDeleteInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-device-delete-input.md) non-null input

Input for deleting an OTA device.
