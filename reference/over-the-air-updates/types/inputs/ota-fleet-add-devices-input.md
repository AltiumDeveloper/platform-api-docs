---
title: "OtaFleetAddDevicesInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-add-devices-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaFleetAddDevicesInput

Input for adding devices to an OTA fleet.

### Member Of

[`otaFleetAddDevices`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-add-devices.md) mutation

```graphql
input OtaFleetAddDevicesInput {
  deviceIds: [ID!]!
  fleetId: ID!
}
```

### Fields

#### `deviceIds` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifiers of the devices to add, at least one.

#### `fleetId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the fleet.
