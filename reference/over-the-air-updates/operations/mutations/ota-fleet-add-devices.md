---
title: "otaFleetAddDevices"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-add-devices"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaFleetAddDevices

Adds devices to an OTA fleet.

### Type

#### [`OtaFleetAddDevicesPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-add-devices-payload.md) object

The result of adding devices to an OTA fleet.

```graphql
otaFleetAddDevices(
  input: OtaFleetAddDevicesInput!
): OtaFleetAddDevicesPayload!
```

### Arguments

#### `input` · [`OtaFleetAddDevicesInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-add-devices-input.md) non-null input

Input for adding devices to an OTA fleet.
