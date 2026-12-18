---
title: "PlatformWorkspaceAISettingsUpdatePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-update-payload"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsUpdatePayload

The result of updating the AI agent settings of the workspace.

### Returned By

[`platformWorkspaceAISettingsUpdate`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/mutations/platform-workspace-aisettings-update.md) mutation

```graphql
type PlatformWorkspaceAISettingsUpdatePayload {
  errors: [PlatformWorkspaceAISettingsUpdateError!]!
  settings: PlatformWorkspaceAISettings
}
```

### Fields

#### `errors` · [`[PlatformWorkspaceAISettingsUpdateError!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-update-error.md) non-null union

Why the settings were not saved. Empty when they were.

#### `settings` · [`PlatformWorkspaceAISettings`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings.md) object

The saved settings. Null when the errors say why they were not saved.
