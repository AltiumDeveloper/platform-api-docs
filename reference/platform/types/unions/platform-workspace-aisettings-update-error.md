---
title: "PlatformWorkspaceAISettingsUpdateError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-update-error"
bounded_context: "Platform"
kind: "unions"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsUpdateError

A reason the AI agent settings were not saved. The client shows its own localized text for each error type.

### Member Of

[`PlatformWorkspaceAISettingsUpdatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-update-payload.md) object

```graphql
union PlatformWorkspaceAISettingsUpdateError = PlatformWorkspaceAISettingsProviderRequiredError | PlatformWorkspaceAISettingsProviderInvalidError | PlatformWorkspaceAISettingsApiKeyRequiredError | PlatformWorkspaceAISettingsApiKeyInvalidError | PlatformWorkspaceAISettingsApiKeyRejectedError | PlatformWorkspaceAISettingsEndpointInvalidError | PlatformWorkspaceAISettingsEndpointNotAllowedError | PlatformWorkspaceAISettingsProviderUnreachableError | PlatformWorkspaceAISettingsConflictError
```

### Possible types

#### [`PlatformWorkspaceAISettingsProviderRequiredError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-provider-required-error.md) object

A provider is required when AI agents are turned on.

#### [`PlatformWorkspaceAISettingsProviderInvalidError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-provider-invalid-error.md) object

The provider is not one of "BEDROCK", "ANTHROPIC" or "OPEN\_AI".

#### [`PlatformWorkspaceAISettingsApiKeyRequiredError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-api-key-required-error.md) object

An API key is required: none is stored, or the endpoint changed.

#### [`PlatformWorkspaceAISettingsApiKeyInvalidError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-api-key-invalid-error.md) object

The API key contains characters other than visible ASCII.

#### [`PlatformWorkspaceAISettingsApiKeyRejectedError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-api-key-rejected-error.md) object

The provider rejected the API key.

#### [`PlatformWorkspaceAISettingsEndpointInvalidError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-endpoint-invalid-error.md) object

The endpoint is not an HTTPS URL on the default port without credentials, query or fragment.

#### [`PlatformWorkspaceAISettingsEndpointNotAllowedError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-endpoint-not-allowed-error.md) object

The endpoint host is not on a globally reachable address.

#### [`PlatformWorkspaceAISettingsProviderUnreachableError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-provider-unreachable-error.md) object

The provider could not be reached to check the API key.

#### [`PlatformWorkspaceAISettingsConflictError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-conflict-error.md) object

The stored key or endpoint was changed by someone else while the update was being checked.
