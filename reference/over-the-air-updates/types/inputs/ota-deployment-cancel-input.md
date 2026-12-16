---
title: "OtaDeploymentCancelInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-cancel-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaDeploymentCancelInput

Input for cancelling an OTA deployment.

### Member Of

[`otaDeploymentCancel`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-cancel.md) mutation

```graphql
input OtaDeploymentCancelInput {
  id: ID!
}
```

### Fields

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the deployment to cancel.
