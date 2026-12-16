---
title: "OtaMetricDataPoint"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-metric-data-point"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: true
deprecated: false
---

# OtaMetricDataPoint

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

The value of a metric at a point in time.

### Common Data Model

- [Metric Data Point](https://w3id.org/altium/cdm/ota/MetricDataPoint) — Metric Data Point is the value of a metric at a point in time.
  - IRI: [`https://w3id.org/altium/cdm/ota/MetricDataPoint`](https://w3id.org/altium/cdm/ota/MetricDataPoint)

### Member Of

[`OtaMetricSeries`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-metric-series.md) object

```graphql
type OtaMetricDataPoint {
  timestamp: DateTime!
  value: Float
}
```

### Fields

#### `timestamp` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

The date and time of the data point, in UTC.

#### `value` · [`Float`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/float.md) scalar

The metric value. Absent when no value is available.
