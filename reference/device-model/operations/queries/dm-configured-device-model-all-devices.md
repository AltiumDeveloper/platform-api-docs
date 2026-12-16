---
title: "dmConfiguredDeviceModelAllDevices"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/operations/queries/dm-configured-device-model-all-devices"
bounded_context: "Device Model"
kind: "queries"
experimental: true
deprecated: false
---

# dmConfiguredDeviceModelAllDevices

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Type

#### [`DmDeviceModelAsConfigured`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-device-model-as-configured.md) object **EXPERIMENTAL**

GraphQL type that exposes the device model as configured, typically after user or tool selections.

```graphql
dmConfiguredDeviceModelAllDevices(
  sessionId: String!
): [DmDeviceModelAsConfigured]!
```

### Arguments

#### `sessionId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar
