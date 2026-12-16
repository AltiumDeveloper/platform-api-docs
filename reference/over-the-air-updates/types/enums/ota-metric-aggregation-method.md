---
title: "OtaMetricAggregationMethod"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-metric-aggregation-method"
bounded_context: "Over-the-Air Updates"
kind: "enums"
experimental: true
deprecated: false
---

# OtaMetricAggregationMethod

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

The method used to aggregate the values a device reported within one time bucket.

### Member Of

[`OtaMetricSeries`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-metric-series.md) object

```graphql
enum OtaMetricAggregationMethod {
  AVERAGE
  COUNT
  LAST
  MAX
  MIN
  RAW
}
```

### Values

#### `AVERAGE`

The average of the values reported in the bucket.

#### `COUNT`

The number of values reported in the bucket.

#### `LAST`

The last value reported in the bucket.

#### `MAX`

The highest value reported in the bucket.

#### `MIN`

The lowest value reported in the bucket.

#### `RAW`

The values are not aggregated; each data point is a reported value.
