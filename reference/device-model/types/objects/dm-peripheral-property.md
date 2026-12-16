---
title: "DmPeripheralProperty"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-peripheral-property"
bounded_context: "Device Model"
kind: "objects"
experimental: true
deprecated: false
---

# DmPeripheralProperty

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Peripheral property or metadata entry.

### Member Of

[`DmPeripheral`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-peripheral.md) object

```graphql
type DmPeripheralProperty {
  display: String!
}
```

### Fields

#### `display` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Display representation of the property.
