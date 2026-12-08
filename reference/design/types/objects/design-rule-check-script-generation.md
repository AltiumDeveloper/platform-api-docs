---
title: "DesignRuleCheckScriptGeneration"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation"
bounded_context: "Design"
kind: "objects"
experimental: false
deprecated: false
---

# DesignRuleCheckScriptGeneration

A request to write a script from a natural language description, with its outcome.

### Returned By

[`design.ruleCheckScriptGeneration.byGenerationId`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/queries/design/rule-check-script-generation/by-generation-id.md) query

### Member Of

[`DesignRuleCheckScriptGenerationExecutePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-execute-payload.md) object

```graphql
type DesignRuleCheckScriptGeneration {
  createdAt: DateTime!
  error: DesignRuleCheckScriptGenerationError
  generationId: String!
  script: String
  scriptKind: String!
  startedByUserId: ID!
  status: String!
}
```

### Fields

#### `createdAt` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

When the generation was requested.

#### `error` · [`DesignRuleCheckScriptGenerationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-error.md) object

Why no script was written. Set when the status is "FAILED".

#### `generationId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The identifier to read the generation with.

#### `script` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The Python script. Set when the status is "COMPLETED".

#### `scriptKind` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The kind of script that was requested. One of "ELECTRICAL\_RULE\_CHECK".

#### `startedByUserId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The workspace user who requested the generation.

#### `status` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Where the generation is in its life cycle. One of "PENDING", "COMPLETED", "FAILED".
