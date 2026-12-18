---
title: "platformWorkspaceAISettingsUpdate"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-workspace-aisettings-update"
bounded_context: "Platform"
kind: "mutations"
experimental: false
deprecated: false
---

# platformWorkspaceAISettingsUpdate

Updates the AI agent settings of the workspace. A new or changed API key is checked against the provider before it is saved. Workspace administrators only.

### Type

#### [`PlatformWorkspaceAISettingsUpdatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-update-payload.md) object

The result of updating the AI agent settings of the workspace.

```graphql
platformWorkspaceAISettingsUpdate(
  input: PlatformWorkspaceAISettingsUpdateInput!
): PlatformWorkspaceAISettingsUpdatePayload!
```

### Arguments

#### `input` · [`PlatformWorkspaceAISettingsUpdateInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-workspace-aisettings-update-input.md) non-null input
