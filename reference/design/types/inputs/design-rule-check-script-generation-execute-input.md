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
  projectId: ID
  prompt: String!
  scriptKind: String!
}
```

### Fields

#### `projectId` · [`ID`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) scalar

Optional. The GRID of a design project of the workspace that shows the model an example of the data a script reads. The script is not written for this project only.

#### `prompt` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

What the script has to do, as the user describes it. At most 4000 characters.

#### `scriptKind` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The kind of script to write. One of "ELECTRICAL\_RULE\_CHECK".
