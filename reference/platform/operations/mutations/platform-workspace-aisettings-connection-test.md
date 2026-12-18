---
title: "platformWorkspaceAISettingsConnectionTest"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-workspace-aisettings-connection-test"
bounded_context: "Platform"
kind: "mutations"
experimental: false
deprecated: false
---

# platformWorkspaceAISettingsConnectionTest

Checks an API key and endpoint with the AI provider without saving them. Without a new key, the stored key of the provider is tested. Workspace administrators only.

### Type

#### [`PlatformWorkspaceAISettingsConnectionTestPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-connection-test-payload.md) object

The result of testing the connection with an AI provider.

```graphql
platformWorkspaceAISettingsConnectionTest(
  input: PlatformWorkspaceAISettingsConnectionTestInput!
): PlatformWorkspaceAISettingsConnectionTestPayload!
```

### Arguments

#### `input` · [`PlatformWorkspaceAISettingsConnectionTestInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-workspace-aisettings-connection-test-input.md) non-null input
