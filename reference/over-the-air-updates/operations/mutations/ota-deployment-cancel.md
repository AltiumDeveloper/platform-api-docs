---
title: "otaDeploymentCancel"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-cancel"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaDeploymentCancel

Cancels an OTA deployment that has not yet been received by the device.

### Type

#### [`OtaDeploymentCancelPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-cancel-payload.md) object

The result of cancelling an OTA deployment.

```graphql
otaDeploymentCancel(
  input: OtaDeploymentCancelInput!
): OtaDeploymentCancelPayload!
```

### Arguments

#### `input` · [`OtaDeploymentCancelInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-cancel-input.md) non-null input

Input for cancelling an OTA deployment.
