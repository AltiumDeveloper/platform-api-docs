---
title: "DesignRuleCheckScriptGenerationExecutePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-execute-payload"
bounded_context: "Design"
kind: "objects"
experimental: false
deprecated: false
---

# DesignRuleCheckScriptGenerationExecutePayload

The result of requesting a script generation.

### Returned By

[`designRuleCheckScriptGenerationExecute`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/mutations/design-rule-check-script-generation-execute.md) mutation

```graphql
type DesignRuleCheckScriptGenerationExecutePayload {
  errors: [DesignRuleCheckScriptGenerationExecuteError!]!
  ruleCheckScriptGeneration: DesignRuleCheckScriptGeneration
}
```

### Fields

#### `errors` · [`[DesignRuleCheckScriptGenerationExecuteError!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/unions/design-rule-check-script-generation-execute-error.md) non-null union

Why the generation was not started. Empty when it was.

#### `ruleCheckScriptGeneration` · [`DesignRuleCheckScriptGeneration`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation.md) object

The started generation. Null when the errors say why it was not started.
