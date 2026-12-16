---
title: "OtaDeploymentStatus"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-deployment-status"
bounded_context: "Over-the-Air Updates"
kind: "enums"
experimental: true
deprecated: false
---

# OtaDeploymentStatus

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

The status of an OTA deployment on one target device. Whether a completed deployment succeeded is reported by the deployment result.

### Member Of

[`OtaDeploymentNotCancellableError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-not-cancellable-error.md) object · [`OtaDeploymentResult`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result.md) object

```graphql
enum OtaDeploymentStatus {
  CANCELLED
  COMPLETED
  IN_PROGRESS
  PENDING
  SCHEDULED
}
```

### Values

#### `CANCELLED`

The deployment was cancelled before it was received by the device.

#### `COMPLETED`

The deployment finished. A deployment where only some ECUs succeeded is also completed and reported as unsuccessful.

#### `IN_PROGRESS`

The device has received the update instructions and is installing.

#### `PENDING`

The deployment is created and not yet received by the device.

#### `SCHEDULED`

The deployment is scheduled to start at a future date and time.
