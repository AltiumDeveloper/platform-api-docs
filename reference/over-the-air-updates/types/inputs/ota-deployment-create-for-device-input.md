---
title: "OtaDeploymentCreateForDeviceInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-create-for-device-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaDeploymentCreateForDeviceInput

Input for creating an OTA deployment for a single device.

### Member Of

[`otaDeploymentCreateForDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-create-for-device.md) mutation

```graphql
input OtaDeploymentCreateForDeviceInput {
  assignments: [OtaDeploymentAssignmentInput!]!
  deviceId: ID!
  scheduledFor: DateTime
}
```

### Fields

#### `assignments` · [`[OtaDeploymentAssignmentInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-assignment-input.md) non-null input

The packages to assign per hardware identifier, at least one.

#### `deviceId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the target device.

#### `scheduledFor` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time to start the deployment, in UTC, or null to start immediately. A date and time in the past is rejected with a validation error.
