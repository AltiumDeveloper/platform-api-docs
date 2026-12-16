---
title: "OtaDeploymentResult"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeploymentResult

The outcome of an OTA deployment on one target device. It is updated from the reports of the device as the update progresses.

### Common Data Model

- [Deployment Result](https://w3id.org/altium/cdm/ota/DeploymentResult) — Deployment Result is the outcome of a deployment on one target device, from the time the device is addressed by the deployment, before its update is created. It is kept apart from the deployment, which records the request: the request is fixed when it is created, while the result is updated from the reports of the device as the update progresses. A device deployment has one result; a fleet deployment has one result per device of the fleet.

  - IRI: [`https://w3id.org/altium/cdm/ota/DeploymentResult`](https://w3id.org/altium/cdm/ota/DeploymentResult)
  - GRID: `grid:workspace:{workspace-id}:ota:deployment-result/{id}`

### Returned By

[`ota.deploymentResult.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment-result/by-id.md) query · [`ota.deploymentResult.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment-result/by-ids.md) query

### Member Of

[`OtaDeploymentResultConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result-connection.md) object · [`OtaDeploymentResultEdge`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result-edge.md) object

```graphql
type OtaDeploymentResult {
  completedAt: DateTime
  deployment: OtaDeployment!
  device: OtaDevice!
  id: ID!
  isSuccessful: Boolean
  resultCode: String
  resultDescription: String
  status: OtaDeploymentStatus
}
```

### Fields

#### `completedAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the deployment finished on the device, in UTC.

#### `deployment` · [`OtaDeployment!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) non-null object

The deployment whose outcome the result records.

#### `device` · [`OtaDevice!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device.md) non-null object

The target device the result applies to.

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The unique identifier of the deployment result.

#### `isSuccessful` · [`Boolean`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) scalar

Indicates whether the deployment on the device succeeded, once reported. False when any ECU of the device failed to install its package.

#### `resultCode` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The result code reported by the device.

#### `resultDescription` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The human-readable result reported by the device.

#### `status` · [`OtaDeploymentStatus`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-deployment-status.md) enum **EXPERIMENTAL**

The status of the deployment on the device.
