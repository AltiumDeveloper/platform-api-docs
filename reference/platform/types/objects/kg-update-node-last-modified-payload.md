---
title: "KgUpdateNodeLastModifiedPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/kg-update-node-last-modified-payload"
bounded_context: "Platform"
kind: "objects"
experimental: true
deprecated: false
---

# KgUpdateNodeLastModifiedPayload

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Returned By

[`kgUpdateNodeLastModified`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/kg-update-node-last-modified.md) mutation

```graphql
type KgUpdateNodeLastModifiedPayload {
  isUpdated: Boolean!
}
```

### Fields

#### `isUpdated` · [`Boolean!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) non-null scalar

Whether the entity was found and its modification time was sent to Vault.
