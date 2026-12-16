---
title: "OtaDeploymentCancelError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-cancel-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaDeploymentCancelError

Errors that may occur when cancelling an OTA deployment.

### Member Of

[`OtaDeploymentCancelPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-cancel-payload.md) object

```graphql
union OtaDeploymentCancelError = OtaNotFoundError | OtaDeploymentNotCancellableError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.

#### [`OtaDeploymentNotCancellableError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-not-cancellable-error.md) object

An error that occurs when a deployment has already been received by the device and cannot be cancelled.
