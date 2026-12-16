---
title: "DmExecuteDeviceEvaluationByFamilyInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/inputs/dm-execute-device-evaluation-by-family-input"
bounded_context: "Device Model"
kind: "inputs"
experimental: true
deprecated: false
---

# DmExecuteDeviceEvaluationByFamilyInput

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Member Of

[`dmExecuteDeviceEvaluationByFamily`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/operations/mutations/dm-execute-device-evaluation-by-family.md) mutation

```graphql
input DmExecuteDeviceEvaluationByFamilyInput {
  deviceFamily: String!
  evaluationStrategy: DmModelEvaluationStrategy
  includeDiagnostics: Boolean
  payload: [DmRequiredPeripheralPayloadInput!]!
  vendor: String!
}
```

### Fields

#### `deviceFamily` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

#### `evaluationStrategy` · [`DmModelEvaluationStrategy`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/enums/dm-model-evaluation-strategy.md) enum

#### `includeDiagnostics` · [`Boolean`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) scalar

#### `payload` · [`[DmRequiredPeripheralPayloadInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/inputs/dm-required-peripheral-payload-input.md) non-null input

#### `vendor` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar
