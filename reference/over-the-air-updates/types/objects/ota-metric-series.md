---
title: "OtaMetricSeries"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-metric-series"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: true
deprecated: false
---

# OtaMetricSeries

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

The time series of one metric reported by an OTA device, with the values in each time bucket aggregated by one method.

### Common Data Model

- [Metric Series](https://w3id.org/altium/cdm/ota/MetricSeries) — Metric Series is the time series of one metric reported by a device, with the values in each time bucket aggregated by one method.
  - IRI: [`https://w3id.org/altium/cdm/ota/MetricSeries`](https://w3id.org/altium/cdm/ota/MetricSeries)

### Member Of

[`OtaDeviceMetrics`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-metrics.md) object

```graphql
type OtaMetricSeries {
  aggregationBucket: String
  aggregationMethod: OtaMetricAggregationMethod
  dataPoints: [OtaMetricDataPoint!]
  name: String!
}
```

### Fields

#### `aggregationBucket` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The length of each aggregation bucket as reported by the provider.

#### `aggregationMethod` · [`OtaMetricAggregationMethod`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-metric-aggregation-method.md) enum

The method used to aggregate values within each time bucket.

#### `dataPoints` · [`[OtaMetricDataPoint!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-metric-data-point.md) list object

The data points of the metric series, in chronological order.

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The metric name, for example \*mem\_free\*.
