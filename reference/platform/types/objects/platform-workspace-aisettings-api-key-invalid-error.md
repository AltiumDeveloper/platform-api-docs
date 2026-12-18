---
title: "PlatformWorkspaceAISettingsApiKeyInvalidError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-api-key-invalid-error"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsApiKeyInvalidError

The API key contains characters other than visible ASCII.

### Interfaces

#### [`Error`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/interfaces/error.md) interface

### Implemented By

[`PlatformWorkspaceAISettingsConnectionTestError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-connection-test-error.md) union · [`PlatformWorkspaceAISettingsUpdateError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-update-error.md) union

```graphql
type PlatformWorkspaceAISettingsApiKeyInvalidError implements Error {
  message: String!
}
```

### Fields

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

What went wrong, in English, as a fallback for an error type the client does not know.
