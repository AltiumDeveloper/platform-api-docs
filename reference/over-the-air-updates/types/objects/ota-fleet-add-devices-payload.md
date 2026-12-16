---
title: "OtaFleetAddDevicesPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-add-devices-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaFleetAddDevicesPayload

The result of adding devices to an OTA fleet.

### Returned By

[`otaFleetAddDevices`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-add-devices.md) mutation

```graphql
type OtaFleetAddDevicesPayload {
  errors: [OtaFleetAddDevicesError!]
  fleet: OtaFleet
}
```

### Fields

#### `errors` · [`[OtaFleetAddDevicesError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-add-devices-error.md) list union

Errors that occurred during the operation.

#### `fleet` · [`OtaFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) object

The updated fleet.
