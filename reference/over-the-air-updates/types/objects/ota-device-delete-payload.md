---
title: "OtaDeviceDeletePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-delete-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeviceDeletePayload

The result of deleting an OTA device.

### Returned By

[`otaDeviceDelete`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-device-delete.md) mutation

```graphql
type OtaDeviceDeletePayload {
  deletedDeviceId: ID
  errors: [OtaDeviceDeleteError!]
}
```

### Fields

#### `deletedDeviceId` · [`ID`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) scalar

The identifier of the deleted device.

#### `errors` · [`[OtaDeviceDeleteError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-device-delete-error.md) list union

Errors that occurred during the operation.
