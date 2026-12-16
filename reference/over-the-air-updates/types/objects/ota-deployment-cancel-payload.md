---
title: "OtaDeploymentCancelPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-cancel-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeploymentCancelPayload

The result of cancelling an OTA deployment.

### Returned By

[`otaDeploymentCancel`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-cancel.md) mutation

```graphql
type OtaDeploymentCancelPayload {
  deployment: OtaDeployment
  errors: [OtaDeploymentCancelError!]
}
```

### Fields

#### `deployment` · [`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) object

The cancelled deployment.

#### `errors` · [`[OtaDeploymentCancelError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-cancel-error.md) list union

Errors that occurred during the operation.
