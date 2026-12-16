---
title: "KgUpdateNodeLastModifiedInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/kg-update-node-last-modified-input"
bounded_context: "Platform"
kind: "inputs"
experimental: true
deprecated: false
---

# KgUpdateNodeLastModifiedInput

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Member Of

[`kgUpdateNodeLastModified`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/kg-update-node-last-modified.md) mutation

```graphql
input KgUpdateNodeLastModifiedInput {
  id: ID!
  lastModifiedDate: DateTime
}
```

### Fields

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The grid identifier of the entity to update.

#### `lastModifiedDate` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The modification time to record. Defaults to the current time. An earlier value than the one already stored is ignored; a future value is capped at the current time.
