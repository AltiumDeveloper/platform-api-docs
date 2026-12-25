---
title: "platform.workspace.aiSettings"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/queries/platform/workspace/ai-settings"
bounded_context: "Platform"
kind: "queries"
experimental: false
deprecated: false
---

# platform.workspace.aiSettings

The AI agent settings of the workspace. Stored API keys are never returned. Whether AI agents are turned on is available to all workspace members, the other settings to workspace administrators only.

```graphql
platform {
  workspace {
    aiSettings: PlatformWorkspaceAISettings!
  }
}
```

### Type

#### [`PlatformWorkspaceAISettings`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings.md) object

The AI agent settings of a workspace.
