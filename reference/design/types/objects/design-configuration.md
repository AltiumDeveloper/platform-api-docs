---
title: "DesignConfiguration"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-configuration"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignConfiguration

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

Represents the configuration settings for a design.

### Member Of

[`DesignData`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-data.md) object

```graphql
type DesignConfiguration {
  customChecks: [DesignCustomCheckConfigurationItem!]!
}
```

### Fields

#### `customChecks` · [`[DesignCustomCheckConfigurationItem!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-custom-check-configuration-item.md) non-null object

The custom check configurations defined for the design.
