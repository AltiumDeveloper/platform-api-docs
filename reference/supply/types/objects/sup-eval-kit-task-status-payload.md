---
title: "SupEvalKitTaskStatusPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-eval-kit-task-status-payload"
bounded_context: "Supply"
kind: "objects"
experimental: false
deprecated: false
---

# SupEvalKitTaskStatusPayload

The status of a task, for example the artifact generation of a project source.

### Returned By

[`supEvalKitTaskStatuses`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/operations/queries/sup-eval-kit-task-statuses.md) query

```graphql
type SupEvalKitTaskStatusPayload {
  createdAt: DateTime!
  id: String!
  status: SupEvalKitTaskStatus!
  updatedAt: DateTime!
}
```

### Fields

#### `createdAt` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

When the task was created.

#### `id` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The identifier of the task.

#### `status` · [`SupEvalKitTaskStatus!`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-eval-kit-task-status.md) non-null enum

The status of the task.

#### `updatedAt` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

When the task was last updated.
