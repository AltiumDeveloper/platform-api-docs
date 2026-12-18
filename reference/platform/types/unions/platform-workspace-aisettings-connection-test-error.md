---
title: "PlatformWorkspaceAISettingsConnectionTestError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/unions/platform-workspace-aisettings-connection-test-error"
bounded_context: "Platform"
kind: "unions"
experimental: false
deprecated: false
---

# PlatformWorkspaceAISettingsConnectionTestError

A reason the connection test with the provider failed. The client shows its own localized text for each error type.

### Member Of

[`PlatformWorkspaceAISettingsConnectionTestPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-connection-test-payload.md) object

```graphql
union PlatformWorkspaceAISettingsConnectionTestError = PlatformWorkspaceAISettingsProviderInvalidError | PlatformWorkspaceAISettingsProviderNotTestableError | PlatformWorkspaceAISettingsApiKeyRequiredError | PlatformWorkspaceAISettingsApiKeyInvalidError | PlatformWorkspaceAISettingsApiKeyRejectedError | PlatformWorkspaceAISettingsEndpointInvalidError | PlatformWorkspaceAISettingsEndpointNotAllowedError | PlatformWorkspaceAISettingsProviderUnreachableError
```

### Possible types

#### [`PlatformWorkspaceAISettingsProviderInvalidError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-provider-invalid-error.md) object

The provider is not one of "BEDROCK", "ANTHROPIC" or "OPEN\_AI".

#### [`PlatformWorkspaceAISettingsProviderNotTestableError`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/platform-workspace-aisettings-provider-not-testable-error.md) object

The provider has no workspace key or endpoint to test: "BEDROCK" runs on models Altium provides.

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
