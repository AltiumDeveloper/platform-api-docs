---
title: "PlatformWorkspaceAISettingsProviderUnreachableError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-provider-unreachable-error"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsProviderUnreachableError

The provider could not be reached to check the API key.

### Interfaces

#### [`Error`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/interfaces/error.md) interface

### Implemented By

[`PlatformWorkspaceAISettingsConnectionTestError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-connection-test-error.md) union · [`PlatformWorkspaceAISettingsUpdateError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-update-error.md) union

```graphql
type PlatformWorkspaceAISettingsProviderUnreachableError implements Error {
  message: String!
}
```

### Fields

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

What went wrong, in English, as a fallback for an error type the client does not know.
