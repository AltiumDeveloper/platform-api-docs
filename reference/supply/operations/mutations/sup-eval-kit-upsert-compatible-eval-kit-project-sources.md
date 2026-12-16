---
title: "supEvalKitUpsertCompatibleEvalKitProjectSources"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/operations/mutations/sup-eval-kit-upsert-compatible-eval-kit-project-sources"
bounded_context: "Supply"
kind: "mutations"
experimental: false
deprecated: false
---

# supEvalKitUpsertCompatibleEvalKitProjectSources

Insert or update project sources of a software project compatible evaluation kit. A project source is identified by type, device family, toolchain, toolchain version and framework (CMAKE and RASC\_CMAKE count as the same type); a match is updated, otherwise a new project source is added. SDM generation is started for every project source. With replace existing, the upload is always added as a new project source, and every current project source is removed once its SDM generation finishes.

### Type

#### [`SupEvalKitUpsertCompatibleEvalKitProjectSourcesPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/objects/sup-eval-kit-upsert-compatible-eval-kit-project-sources-payload.md) object

Payload returned after inserting or updating project sources.

```graphql
supEvalKitUpsertCompatibleEvalKitProjectSources(
  input: SupEvalKitUpsertCompatibleEvalKitProjectSourcesInput!
): SupEvalKitUpsertCompatibleEvalKitProjectSourcesPayload!
```

### Arguments

#### `input` · [`SupEvalKitUpsertCompatibleEvalKitProjectSourcesInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-upsert-compatible-eval-kit-project-sources-input.md) non-null input
