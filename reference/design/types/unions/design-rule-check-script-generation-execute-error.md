---
title: "DesignRuleCheckScriptGenerationExecuteError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/unions/design-rule-check-script-generation-execute-error"
bounded_context: "Design"
kind: "unions"
experimental: false
deprecated: false
---

# DesignRuleCheckScriptGenerationExecuteError

Why a script generation was not started.

### Member Of

[`DesignRuleCheckScriptGenerationExecutePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-execute-payload.md) object

```graphql
union DesignRuleCheckScriptGenerationExecuteError = DesignRuleCheckScriptGenerationFeatureDisabledError | DesignRuleCheckScriptGenerationInvalidPromptError | DesignRuleCheckScriptGenerationInvalidScriptKindError | DesignRuleCheckScriptGenerationInvalidProjectIdError
```

### Possible types

#### [`DesignRuleCheckScriptGenerationFeatureDisabledError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-feature-disabled-error.md) object

The feature is not available for the workspace, for example because it is not licensed.

#### [`DesignRuleCheckScriptGenerationInvalidPromptError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-invalid-prompt-error.md) object

The prompt is missing or does not meet the requirements.

#### [`DesignRuleCheckScriptGenerationInvalidScriptKindError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-invalid-script-kind-error.md) object

The script kind is not one of the kinds the service writes scripts of.

#### [`DesignRuleCheckScriptGenerationInvalidProjectIdError`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-rule-check-script-generation-invalid-project-id-error.md) object

The example project id is not the GRID of a design project of the current workspace.
