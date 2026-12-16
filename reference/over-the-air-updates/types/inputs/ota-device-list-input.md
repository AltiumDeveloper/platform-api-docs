---
title: "OtaDeviceListInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-device-list-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaDeviceListInput

Filter criteria for listing OTA devices.

### Member Of

[`ota.device.list`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/device/list.md) query

```graphql
input OtaDeviceListInput {
  nameContains: String
}
```

### Fields

#### `nameContains` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns devices whose name contains the given text.
