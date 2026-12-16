---
title: "OtaFleetRemoveDevicesPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-remove-devices-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaFleetRemoveDevicesPayload

The result of removing devices from an OTA fleet.

### Returned By

[`otaFleetRemoveDevices`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-remove-devices.md) mutation

```graphql
type OtaFleetRemoveDevicesPayload {
  errors: [OtaFleetRemoveDevicesError!]
  fleet: OtaFleet
}
```

### Fields

#### `errors` · [`[OtaFleetRemoveDevicesError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-remove-devices-error.md) list union

Errors that occurred during the operation.

#### `fleet` · [`OtaFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) object

The updated fleet.
