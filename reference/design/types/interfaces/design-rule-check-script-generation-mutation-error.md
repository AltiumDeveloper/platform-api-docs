---
title: "DesignRuleCheckScriptGenerationMutationError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/interfaces/design-rule-check-script-generation-mutation-error"
bounded_context: "Design"
kind: "interfaces"
experimental: false
deprecated: false
---

# DesignRuleCheckScriptGenerationMutationError

An error that a mutation reports in its payload.

### Implemented By

[`DesignRuleCheckScriptGenerationFeatureDisabledError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-feature-disabled-error.md) object · [`DesignRuleCheckScriptGenerationInvalidProjectIdError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-invalid-project-id-error.md) object · [`DesignRuleCheckScriptGenerationInvalidPromptError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-invalid-prompt-error.md) object · [`DesignRuleCheckScriptGenerationInvalidScriptKindError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-invalid-script-kind-error.md) object

```graphql
interface DesignRuleCheckScriptGenerationMutationError {
  code: String!
  message: String!
}
```

### Fields

#### `code` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

A stable code to base the text shown to the user on. One of "FEATURE\_DISABLED", "INVALID\_PROMPT", "INVALID\_SCRIPT\_KIND", "INVALID\_PROJECT\_ID".

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

What went wrong, for diagnostics or as a fallback when the code is not translated.
