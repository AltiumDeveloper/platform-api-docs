---
title: "SupEvalKitTaskStatus"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-eval-kit-task-status"
bounded_context: "Supply"
kind: "enums"
experimental: false
deprecated: false
---

# SupEvalKitTaskStatus

The status of a task.

### Member Of

[`SupEvalKitTaskStatusPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-eval-kit-task-status-payload.md) object

```graphql
enum SupEvalKitTaskStatus {
  ABORTED
  COMPLETED
  ERROR
  PARTIAL_SUCCESS
  PENDING
  PROCESSING
  UNKNOWN
  WARNING
}
```

### Values

#### `ABORTED`

The task was aborted.

#### `COMPLETED`

The task finished successfully.

#### `ERROR`

The task failed.

#### `PARTIAL_SUCCESS`

Some parts of the task succeeded and some failed.

#### `PENDING`

The task is waiting to start.

#### `PROCESSING`

The task is running.

#### `UNKNOWN`

The status of the task is unknown.

#### `WARNING`

The task finished with a warning.
