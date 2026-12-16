---
title: "OtaDeviceMetrics"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-metrics"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: true
deprecated: false
---

# OtaDeviceMetrics

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

The metric series reported by one OTA device.

### Common Data Model

- [Device Metrics](https://w3id.org/altium/cdm/ota/DeviceMetrics) — The metric series reported by one device.
  - IRI: [`https://w3id.org/altium/cdm/ota/DeviceMetrics`](https://w3id.org/altium/cdm/ota/DeviceMetrics)

### Returned By

[`ota.metrics.byDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/metrics/by-device.md) query

```graphql
type OtaDeviceMetrics {
  device: OtaDevice!
  series: [OtaMetricSeries!]
}
```

### Fields

#### `device` · [`OtaDevice!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device.md) non-null object

The device associated with the metrics.

#### `series` · [`[OtaMetricSeries!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-metric-series.md) list object

The metric series reported by the device.
