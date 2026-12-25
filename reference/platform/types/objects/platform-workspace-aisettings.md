---
title: "PlatformWorkspaceAISettings"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettings

The AI agent settings of a workspace.

### Returned By

[`platform.workspace.aiSettings`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/queries/platform/workspace/ai-settings.md) query

### Member Of

[`PlatformWorkspaceAISettingsUpdatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-update-payload.md) object

```graphql
type PlatformWorkspaceAISettings {
  anthropic: PlatformWorkspaceAIProviderSettings!
  isEnabled: Boolean!
  openAI: PlatformWorkspaceAIProviderSettings!
  provider: String
}
```

### Fields

#### `anthropic` · [`PlatformWorkspaceAIProviderSettings!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aiprovider-settings.md) non-null object

The stored settings of the Anthropic provider. Workspace administrators only.

#### `isEnabled` · [`Boolean!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) non-null scalar

Whether AI agents are turned on for the workspace. Available to all workspace members.

#### `openAI` · [`PlatformWorkspaceAIProviderSettings!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aiprovider-settings.md) non-null object

The stored settings of the provider of the GPT models. Workspace administrators only.

#### `provider` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The selected provider: "BEDROCK", "ANTHROPIC" or "OPEN\_AI". Null when the stored provider is not one this API offers. Workspace administrators only.
