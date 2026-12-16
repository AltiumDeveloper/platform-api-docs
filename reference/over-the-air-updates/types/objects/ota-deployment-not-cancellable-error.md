---
title: "OtaDeploymentNotCancellableError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-not-cancellable-error"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeploymentNotCancellableError

An error that occurs when a deployment has already been received by the device and cannot be cancelled.

### Interfaces

#### [`Error`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/interfaces/error.md) interface

### Implemented By

[`OtaDeploymentCancelError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-cancel-error.md) union

```graphql
type OtaDeploymentNotCancellableError implements Error {
  message: String!
  status: OtaDeploymentStatus!
}
```

### Fields

#### `message` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The human-readable error message.

#### `status` · [`OtaDeploymentStatus!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-deployment-status.md) non-null enum **EXPERIMENTAL**

The current status of the deployment.
