---
title: "PlatformWorkspaceAISettingsProviderRequiredError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-provider-required-error"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsProviderRequiredError

A provider is required when AI agents are turned on.

### Interfaces

#### [`Error`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/interfaces/error.md) interface

### Implemented By

[`PlatformWorkspaceAISettingsUpdateError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-update-error.md) union

```graphql
type PlatformWorkspaceAISettingsProviderRequiredError implements Error {
  message: String!
}
```

### Fields

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

What went wrong, in English, as a fallback for an error type the client does not know.
