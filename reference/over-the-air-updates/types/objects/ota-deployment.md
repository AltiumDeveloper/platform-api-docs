---
title: "OtaDeployment"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeployment

An OTA update request that assigns packages to the ECUs of a single device or of all devices in a fleet. Each target device reports its outcome as a separate deployment result.

### Common Data Model

- [Deployment](https://w3id.org/altium/cdm/ota/Deployment) — Deployment represents the request for an OTA update that assigns packages to the ECUs of its target, either a single device or all devices of a single fleet. It records what was requested, not how it was carried out: the outcome on each targeted device is a separate Deployment Result, which refers to the deployment. Provider-specific scheduling and cancellation restrictions are defined by the corresponding API profile.

  - IRI: [`https://w3id.org/altium/cdm/ota/Deployment`](https://w3id.org/altium/cdm/ota/Deployment)
  - GRID: `grid:workspace:{workspace-id}:ota:deployment/{id}`

### Returned By

[`ota.deployment.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment/by-id.md) query · [`ota.deployment.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment/by-ids.md) query

### Member Of

[`OtaDeploymentCancelPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-cancel-payload.md) object · [`OtaDeploymentConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-connection.md) object · [`OtaDeploymentCreateForDevicePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-create-for-device-payload.md) object · [`OtaDeploymentCreateForFleetPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-create-for-fleet-payload.md) object · [`OtaDeploymentEdge`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-edge.md) object · [`OtaDeploymentResult`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result.md) object

```graphql
type OtaDeployment {
  assignments: [OtaDeploymentAssignment!]!
  createdAt: DateTime
  id: ID!
  results(
    after: String
    before: String
    first: Int
    last: Int
  ): OtaDeploymentResultConnection
  scheduledFor: DateTime
  targetDevice: OtaDevice
  targetFleet: OtaFleet
}
```

### Fields

#### `assignments` · [`[OtaDeploymentAssignment!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-assignment.md) non-null object

The packages assigned per hardware identifier, at least one. These correspond to the targets in Uptane terminology.

#### `createdAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the deployment was requested, in UTC, when reported by the provider.

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The unique identifier of the deployment.

#### `results` · [`OtaDeploymentResultConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result-connection.md) object

Returns a page of the results of the deployment, one per target device.

##### `after` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the elements in the list that come after the specified cursor.

##### `before` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the elements in the list that come before the specified cursor.

##### `first` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

Returns the first \_n\_ elements from the list.

##### `last` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

Returns the last \_n\_ elements from the list.

#### `scheduledFor` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the deployment is scheduled to start, in UTC.

#### `targetDevice` · [`OtaDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device.md) object

The single device targeted by the deployment. Exactly one of `targetDevice` and `targetFleet` is set.

#### `targetFleet` · [`OtaFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) object

The fleet targeted by the deployment; all devices of the fleet are addressed. Exactly one of `targetDevice` and `targetFleet` is set.
