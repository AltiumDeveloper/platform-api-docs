---
title: "RsaMotorStudioUpdateMonitorAndControlConfigInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/inputs/rsa-motor-studio-update-monitor-and-control-config-input"
bounded_context: "Renesas (preview)"
kind: "inputs"
experimental: true
deprecated: false
---

# RsaMotorStudioUpdateMonitorAndControlConfigInput

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Member Of

[`rsaMotorStudioUpdateMonitorAndControlConfig`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/operations/mutations/rsa-motor-studio-update-monitor-and-control-config.md) mutation

```graphql
input RsaMotorStudioUpdateMonitorAndControlConfigInput {
  charts: [RsaMotorStudioChartInput!]!
  configId: String!
  gauges: [RsaMotorStudioGaugeInput!]!
  path: String
  projectId: ID!
  tuningParameterKeys: [String!]!
  variables: [RsaMotorStudioControlVariableInput!]!
}
```

### Fields

#### `charts` · [`[RsaMotorStudioChartInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/inputs/rsa-motor-studio-chart-input.md) non-null input

#### `configId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `gauges` · [`[RsaMotorStudioGaugeInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/inputs/rsa-motor-studio-gauge-input.md) non-null input

#### `path` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

#### `projectId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

ID of the project that owns the monitor and control config.

#### `tuningParameterKeys` · [`[String!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `variables` · [`[RsaMotorStudioControlVariableInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/inputs/rsa-motor-studio-control-variable-input.md) non-null input
