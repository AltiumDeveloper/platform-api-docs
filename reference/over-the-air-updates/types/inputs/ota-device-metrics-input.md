---
title: "OtaDeviceMetricsInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-device-metrics-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: true
deprecated: false
---

# OtaDeviceMetricsInput

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

The time range and the metrics to return for an OTA device.

### Member Of

[`ota.metrics.byDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/metrics/by-device.md) query

```graphql
input OtaDeviceMetricsInput {
  from: DateTime!
  names: [String!]
  resolution: Int
  to: DateTime!
}
```

### Fields

#### `from` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

The start of the time range, in UTC.

#### `names` · [`[String!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) list scalar

The names of the metrics to return. When omitted, all metrics reported by the device are returned.

#### `resolution` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

The number of time buckets the time range is divided into, from 1 to 2000. When omitted, the provider default of 200 is used.

#### `to` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

The end of the time range, in UTC. Must be later than `from`.
