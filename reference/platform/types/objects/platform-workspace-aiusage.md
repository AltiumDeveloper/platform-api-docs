---
title: "PlatformWorkspaceAIUsage"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aiusage"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformWorkspaceAIUsage

The AI usage of a workspace in a month.

### Returned By

[`platform.workspace.aiUsage`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/operations/queries/platform/workspace/ai-usage.md) query

```graphql
type PlatformWorkspaceAIUsage {
  dataUpToDate: DateTime
  month: String!
  tokensUsed: Long!
}
```

### Fields

#### `dataUpToDate` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The moment (UTC) up to which the usage data is included in `tokensUsed`. Null when it is not known.

#### `month` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The month in the yyyy-MM format.

#### `tokensUsed` · [`Long!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/long.md) non-null scalar

The tokens AI agents used in the workspace during the month, up to `dataUpToDate`: input and output of all model calls.
