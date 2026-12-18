---
title: "platform.workspace.aiUsage"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/queries/platform/workspace/ai-usage"
bounded_context: "Platform"
kind: "queries"
experimental: false
deprecated: false
---

# platform.workspace.aiUsage

The AI usage of the workspace in a month. Refreshed once a day. Workspace administrators only.

### Type

#### [`PlatformWorkspaceAIUsage`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aiusage.md) object

The AI usage of a workspace in a month.

```graphql
platform {
  workspace {
    aiUsage(
      month: String!
    ): PlatformWorkspaceAIUsage!
  }
}
```

### Arguments

#### `month` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The month in the yyyy-MM format, e.g. "2026-11".
