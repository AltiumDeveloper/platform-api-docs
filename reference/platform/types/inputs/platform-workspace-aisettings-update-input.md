---
title: "PlatformWorkspaceAISettingsUpdateInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-workspace-aisettings-update-input"
bounded_context: "Platform"
kind: "inputs"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsUpdateInput

The new AI agent settings of the workspace.

### Member Of

[`platformWorkspaceAISettingsUpdate`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-workspace-aisettings-update.md) mutation

```graphql
input PlatformWorkspaceAISettingsUpdateInput {
  apiKey: String
  endpoint: String
  isEnabled: Boolean!
  provider: String
}
```

### Fields

#### `apiKey` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

A new API key of the selected provider. Null keeps the stored key; changing the endpoint requires the key to be entered again.

#### `endpoint` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The custom HTTPS endpoint of the selected provider. Null keeps the stored endpoint; an empty string means the provider's default endpoint.

#### `isEnabled` · [`Boolean!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) non-null scalar

Whether AI agents are turned on. While off, the stored provider settings are kept as they are.

#### `provider` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The provider to use: "BEDROCK", "ANTHROPIC" or "OPEN\_AI". Required when `isEnabled` is true.
