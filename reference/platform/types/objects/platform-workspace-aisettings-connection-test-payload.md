---
title: "PlatformWorkspaceAISettingsConnectionTestPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-connection-test-payload"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsConnectionTestPayload

The result of testing the connection with an AI provider.

### Returned By

[`platformWorkspaceAISettingsConnectionTest`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-workspace-aisettings-connection-test.md) mutation

```graphql
type PlatformWorkspaceAISettingsConnectionTestPayload {
  errors: [PlatformWorkspaceAISettingsConnectionTestError!]!
  isSuccessful: Boolean!
}
```

### Fields

#### `errors` · [`[PlatformWorkspaceAISettingsConnectionTestError!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-connection-test-error.md) non-null union

Why the test failed. Empty when it succeeded.

#### `isSuccessful` · [`Boolean!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) non-null scalar

Whether the provider accepted the API key at the endpoint.
