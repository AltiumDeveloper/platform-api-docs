---
title: "ota.device.byId"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/device/by-id"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.device.byId

Returns the OTA device with the given identifier.

### Type

#### [`OtaDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device.md) object

A physical unit registered for OTA updates, consisting of one primary ECU and optional secondary ECUs.

```graphql
ota {
  device {
    byId(
      id: ID!
    ): OtaDevice
  }
}
```

### Arguments

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the device.
