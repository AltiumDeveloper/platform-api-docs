---
title: "PlatformWorkspaceAIProviderSettings"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aiprovider-settings"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformWorkspaceAIProviderSettings

The stored settings of a provider that takes the workspace's own API key.

### Member Of

[`PlatformWorkspaceAISettings`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings.md) object

```graphql
type PlatformWorkspaceAIProviderSettings {
  endpoint: String
  hasApiKey: Boolean!
}
```

### Fields

#### `endpoint` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The custom API endpoint, or null for the provider's default endpoint.

#### `hasApiKey` · [`Boolean!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) non-null scalar

Whether an API key is stored. The key itself is never returned.
