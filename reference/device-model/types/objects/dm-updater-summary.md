---
title: "DmUpdaterSummary"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-updater-summary"
bounded_context: "Device Model"
kind: "objects"
experimental: true
deprecated: false
---

# DmUpdaterSummary

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Summary of device model updater run.

### Member Of

[`DmUpdateDeviceFromSdmPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-update-device-from-sdm-payload.md) object

```graphql
type DmUpdaterSummary {
  peripheralChanges: DmPeripheralChanges!
  result: DmResolverResult!
}
```

### Fields

#### `peripheralChanges` · [`DmPeripheralChanges!`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-peripheral-changes.md) non-null object

Added, removed, and modified peripheral instances between incoming SDM and resolved model.

#### `result` · [`DmResolverResult!`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-resolver-result.md) non-null object

Resolver output containing feasibility and selected peripheral instance assignments.
