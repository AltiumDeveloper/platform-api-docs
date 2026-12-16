---
title: "OtaFleetRemoveDevicesInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-remove-devices-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaFleetRemoveDevicesInput

Input for removing devices from an OTA fleet.

### Member Of

[`otaFleetRemoveDevices`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-remove-devices.md) mutation

```graphql
input OtaFleetRemoveDevicesInput {
  deviceIds: [ID!]!
  fleetId: ID!
}
```

### Fields

#### `deviceIds` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifiers of the devices to remove, at least one.

#### `fleetId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the fleet.
