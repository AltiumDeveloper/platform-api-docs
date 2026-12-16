---
title: "OtaDeviceStatus"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-device-status"
bounded_context: "Over-the-Air Updates"
kind: "enums"
experimental: true
deprecated: false
---

# OtaDeviceStatus

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

The OTA update status of a device.

### Member Of

[`OtaDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device.md) object

```graphql
enum OtaDeviceStatus {
  ERROR
  NOT_SEEN
  OUTDATED
  UP_TO_DATE
  UPDATE_PENDING
  UPDATE_SCHEDULED
}
```

### Values

#### `ERROR`

The last update reported an error.

#### `NOT_SEEN`

The device has not connected to the platform yet.

#### `OUTDATED`

The installed software differs from the assigned software.

#### `UP_TO_DATE`

The installed software matches the assigned software.

#### `UPDATE_PENDING`

An update is assigned and waits to be delivered.

#### `UPDATE_SCHEDULED`

An update is scheduled for a future date and time.
