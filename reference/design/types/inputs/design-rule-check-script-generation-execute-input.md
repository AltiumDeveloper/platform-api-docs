---
title: "DesignRuleCheckScriptGenerationExecuteInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/inputs/design-rule-check-script-generation-execute-input"
bounded_context: "Design"
kind: "inputs"
experimental: false
deprecated: false
---

# DesignRuleCheckScriptGenerationExecuteInput

Describes the script to write.

### Member Of

[`designRuleCheckScriptGenerationExecute`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/mutations/design-rule-check-script-generation-execute.md) mutation

```graphql
input DesignRuleCheckScriptGenerationExecuteInput {
  prompt: String!
  scriptKind: String!
}
```

### Fields

#### `prompt` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

What the script has to do, as the user describes it. At most 4000 characters.

#### `scriptKind` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The kind of script to write. One of "ELECTRICAL\_RULE\_CHECK".
