---
title: "SupEvalKitUpsertCompatibleEvalKitProjectSourcesPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-eval-kit-upsert-compatible-eval-kit-project-sources-payload"
bounded_context: "Supply"
kind: "objects"
experimental: false
deprecated: false
---

# SupEvalKitUpsertCompatibleEvalKitProjectSourcesPayload

Payload returned after inserting or updating project sources.

### Returned By

[`supEvalKitUpsertCompatibleEvalKitProjectSources`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/operations/mutations/sup-eval-kit-upsert-compatible-eval-kit-project-sources.md) mutation

```graphql
type SupEvalKitUpsertCompatibleEvalKitProjectSourcesPayload {
  errors: [SupEvalKitUpsertCompatibleEvalKitProjectSourcesError!]
  projectSources: [SupEvalKitUpsertedCompatibleEvalKitProjectSource!]
  success: Boolean
}
```

### Fields

#### `errors` · [`[SupEvalKitUpsertCompatibleEvalKitProjectSourcesError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/unions/sup-eval-kit-upsert-compatible-eval-kit-project-sources-error.md) list union

#### `projectSources` · [`[SupEvalKitUpsertedCompatibleEvalKitProjectSource!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-eval-kit-upserted-compatible-eval-kit-project-source.md) list object

One result per project source of the request, in request order.

#### `success` · [`Boolean`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) scalar

Return true if operation succeeded.
