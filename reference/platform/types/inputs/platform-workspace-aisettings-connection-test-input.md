---
title: "PlatformWorkspaceAISettingsConnectionTestInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-workspace-aisettings-connection-test-input"
bounded_context: "Platform"
kind: "inputs"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsConnectionTestInput

The provider key and endpoint to test, as they would be saved.

### Member Of

[`platformWorkspaceAISettingsConnectionTest`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-workspace-aisettings-connection-test.md) mutation

```graphql
input PlatformWorkspaceAISettingsConnectionTestInput {
  apiKey: String
  endpoint: String
  provider: String!
}
```

### Fields

#### `apiKey` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The API key to test. Null tests the stored key of the provider; changing the endpoint requires the key to be entered again.

#### `endpoint` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The custom HTTPS endpoint to test. Null uses the stored endpoint of the provider; an empty string means the provider's default endpoint.

#### `provider` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The provider to test: "ANTHROPIC" or "OPEN\_AI".
