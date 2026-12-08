---
title: "design.ruleCheckScriptGeneration.byGenerationId"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/queries/design/rule-check-script-generation/by-generation-id"
bounded_context: "Design"
kind: "queries"
experimental: false
deprecated: false
---

# design.ruleCheckScriptGeneration.byGenerationId

Returns the script generation with the given identifier, or `null` when there is none, it has expired or another user started it.

### Type

#### [`DesignRuleCheckScriptGeneration`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation.md) object

A request to write a script from a natural language description, with its outcome.

```graphql
design {
  ruleCheckScriptGeneration {
    byGenerationId(
      generationId: String!
    ): DesignRuleCheckScriptGeneration
  }
}
```

### Arguments

#### `generationId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The identifier of the script generation, as returned when it was started.
