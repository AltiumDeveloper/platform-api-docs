---
title: "ota.device.byIds"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/device/by-ids"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.device.byIds

Returns the OTA devices with the given identifiers, in the same order.

### Type

#### [`OtaDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device.md) object

A physical unit registered for OTA updates, consisting of one primary ECU and optional secondary ECUs.

```graphql
ota {
  device {
    byIds(
      ids: [ID!]!
    ): [OtaDevice]!
  }
}
```

### Arguments

#### `ids` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifiers of the devices.
