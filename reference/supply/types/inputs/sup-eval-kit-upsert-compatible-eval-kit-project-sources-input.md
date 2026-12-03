---
title: "SupEvalKitUpsertCompatibleEvalKitProjectSourcesInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-upsert-compatible-eval-kit-project-sources-input"
bounded_context: "Supply"
kind: "inputs"
experimental: false
deprecated: false
---

# SupEvalKitUpsertCompatibleEvalKitProjectSourcesInput

Input for inserting or updating project sources of a software project compatible evaluation kit.

### Member Of

[`supEvalKitUpsertCompatibleEvalKitProjectSources`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/operations/mutations/sup-eval-kit-upsert-compatible-eval-kit-project-sources.md) mutation

```graphql
input SupEvalKitUpsertCompatibleEvalKitProjectSourcesInput {
  evalKitId: ID!
  projectSources: [SupEvalKitUpsertCompatibleEvalKitProjectSourceInput!]!
  softwareProjectId: ID!
}
```

### Fields

#### `evalKitId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The unique identifier of the evaluation kit.

#### `projectSources` · [`[SupEvalKitUpsertCompatibleEvalKitProjectSourceInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-upsert-compatible-eval-kit-project-source-input.md) non-null input

The project sources to insert or update. Results are returned in the same order.

#### `softwareProjectId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The unique identifier of the software project.
