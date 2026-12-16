---
title: "ota.metrics.byDevice"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/metrics/by-device"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: true
deprecated: false
---

# ota.metrics.byDevice

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Returns the metric series reported by the given device within the requested time range, or null when the device does not exist or is not accessible.

### Type

#### [`OtaDeviceMetrics`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-metrics.md) object **EXPERIMENTAL**

The metric series reported by one OTA device.

```graphql
ota {
  metrics {
    byDevice(
      args: OtaDeviceMetricsInput!
      deviceId: ID!
    ): OtaDeviceMetrics
  }
}
```

### Arguments

#### `args` · [`OtaDeviceMetricsInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-device-metrics-input.md) non-null input

The time range and the metrics to return.

#### `deviceId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the device.
