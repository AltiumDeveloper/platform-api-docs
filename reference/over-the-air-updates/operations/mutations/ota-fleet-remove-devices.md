---
title: "otaFleetRemoveDevices"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-remove-devices"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaFleetRemoveDevices

Removes devices from an OTA fleet.

### Type

#### [`OtaFleetRemoveDevicesPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-remove-devices-payload.md) object

The result of removing devices from an OTA fleet.

```graphql
otaFleetRemoveDevices(
  input: OtaFleetRemoveDevicesInput!
): OtaFleetRemoveDevicesPayload!
```

### Arguments

#### `input` · [`OtaFleetRemoveDevicesInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-remove-devices-input.md) non-null input

Input for removing devices from an OTA fleet.
