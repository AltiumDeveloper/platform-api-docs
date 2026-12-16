---
title: "SupEvalKitUpsertedCompatibleEvalKitProjectSource"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-eval-kit-upserted-compatible-eval-kit-project-source"
bounded_context: "Supply"
kind: "objects"
experimental: false
deprecated: false
---

# SupEvalKitUpsertedCompatibleEvalKitProjectSource

The result of one inserted or updated project source.

### Member Of

[`SupEvalKitUpsertCompatibleEvalKitProjectSourcesPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-eval-kit-upsert-compatible-eval-kit-project-sources-payload.md) object

```graphql
type SupEvalKitUpsertedCompatibleEvalKitProjectSource {
  deduplicated: Boolean!
  projectSourceId: String!
  reference: String!
  taskId: String
}
```

### Fields

#### `deduplicated` · [`Boolean!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) non-null scalar

True when a task was already pending or running for this project source. False when a new task was created for this request.

#### `projectSourceId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The identifier of the inserted or updated project source.

#### `reference` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The reference sent with the project source, or an empty string when none was sent.

#### `taskId` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The task identifier of the artifact generation for this project source. Null when the task could not be queued.
