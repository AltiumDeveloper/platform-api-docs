---
title: "DesignRuleCheckScriptGenerationError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-error"
bounded_context: "Design"
kind: "objects"
experimental: false
deprecated: false
---

# DesignRuleCheckScriptGenerationError

The reason a script generation failed.

### Member Of

[`DesignRuleCheckScriptGeneration`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation.md) object

```graphql
type DesignRuleCheckScriptGenerationError {
  code: String!
  message: String!
}
```

### Fields

#### `code` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Why no script was written. One of "SCRIPT\_NOT\_FEASIBLE", "NOT\_A\_RULE\_CHECK", "GENERATION\_FAILED", "SCRIPT\_TOO\_LONG", "GENERATION\_TIMEOUT", "MODEL\_UNAVAILABLE", "MODEL\_NOT\_CONFIGURED".

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

What went wrong, or what the prompt is missing.
