---
title: "DmExecuteDeviceEvaluationByMpnInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/inputs/dm-execute-device-evaluation-by-mpn-input"
bounded_context: "Device Model"
kind: "inputs"
experimental: true
deprecated: false
---

# DmExecuteDeviceEvaluationByMpnInput

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Member Of

[`dmExecuteDeviceEvaluationByMpn`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/operations/mutations/dm-execute-device-evaluation-by-mpn.md) mutation

```graphql
input DmExecuteDeviceEvaluationByMpnInput {
  deviceMpn: String!
  evaluationStrategy: DmModelEvaluationStrategy
  includeDiagnostics: Boolean
  payload: [DmRequiredPeripheralPayloadInput!]!
}
```

### Fields

#### `deviceMpn` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `evaluationStrategy` · [`DmModelEvaluationStrategy`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/enums/dm-model-evaluation-strategy.md) enum

#### `includeDiagnostics` · [`Boolean`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) scalar

#### `payload` · [`[DmRequiredPeripheralPayloadInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/inputs/dm-required-peripheral-payload-input.md) non-null input
