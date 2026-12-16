---
title: "kgUpdateNodeLastModified"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/kg-update-node-last-modified"
bounded_context: "Platform"
kind: "mutations"
experimental: true
deprecated: false
---

# kgUpdateNodeLastModified

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Updates the modification time of a Vault entity registered in the knowledge graph.

### Type

#### [`KgUpdateNodeLastModifiedPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/kg-update-node-last-modified-payload.md) object **EXPERIMENTAL**

```graphql
kgUpdateNodeLastModified(
  input: KgUpdateNodeLastModifiedInput!
): KgUpdateNodeLastModifiedPayload!
```

### Arguments

#### `input` · [`KgUpdateNodeLastModifiedInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/kg-update-node-last-modified-input.md) non-null input
