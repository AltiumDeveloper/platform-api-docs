---
title: "DesignRuleCheckScriptGenerationInvalidScriptKindError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-invalid-script-kind-error"
bounded_context: "Design"
kind: "objects"
experimental: false
deprecated: false
---

# DesignRuleCheckScriptGenerationInvalidScriptKindError

The script kind is not one of the kinds the service writes scripts of.

### Interfaces

#### [`DesignRuleCheckScriptGenerationMutationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/interfaces/design-rule-check-script-generation-mutation-error.md) interface

An error that a mutation reports in its payload.

### Implemented By

[`DesignRuleCheckScriptGenerationExecuteError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/unions/design-rule-check-script-generation-execute-error.md) union

```graphql
type DesignRuleCheckScriptGenerationInvalidScriptKindError implements DesignRuleCheckScriptGenerationMutationError {
  code: String!
  message: String!
}
```

### Fields

#### `code` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

A stable code to base the text shown to the user on. Always "INVALID\_SCRIPT\_KIND".

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

What went wrong, for diagnostics or as a fallback when the code is not translated.
