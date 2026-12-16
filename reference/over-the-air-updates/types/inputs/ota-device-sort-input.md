---
title: "OtaDeviceSortInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-device-sort-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaDeviceSortInput

Sort order for OTA devices.

### Member Of

[`ota.device.list`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/device/list.md) query

```graphql
input OtaDeviceSortInput {
  activatedAt: SortEnumType
  createdAt: SortEnumType
  deviceId: SortEnumType
  lastSeenAt: SortEnumType
  name: SortEnumType
}
```

### Fields

#### `activatedAt` · [`SortEnumType`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/enums/sort-enum-type.md) enum

Sorts by the first connection date and time.

#### `createdAt` · [`SortEnumType`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/enums/sort-enum-type.md) enum

Sorts by the registration date and time.

#### `deviceId` · [`SortEnumType`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/enums/sort-enum-type.md) enum

Sorts by the device-side identifier.

#### `lastSeenAt` · [`SortEnumType`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/enums/sort-enum-type.md) enum

Sorts by the last seen date and time.

#### `name` · [`SortEnumType`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/enums/sort-enum-type.md) enum

Sorts by the device name.
