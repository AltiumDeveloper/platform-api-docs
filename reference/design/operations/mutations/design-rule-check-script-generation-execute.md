---
title: "designRuleCheckScriptGenerationExecute"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/mutations/design-rule-check-script-generation-execute"
bounded_context: "Design"
kind: "mutations"
experimental: false
deprecated: false
---

# designRuleCheckScriptGenerationExecute

Starts writing a Python script of the given kind from a natural language description and returns the object representing the generation process.

### Type

#### [`DesignRuleCheckScriptGenerationExecutePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-execute-payload.md) object

The result of requesting a script generation.

```graphql
designRuleCheckScriptGenerationExecute(
  input: DesignRuleCheckScriptGenerationExecuteInput!
): DesignRuleCheckScriptGenerationExecutePayload!
```

### Arguments

#### `input` · [`DesignRuleCheckScriptGenerationExecuteInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/inputs/design-rule-check-script-generation-execute-input.md) non-null input
