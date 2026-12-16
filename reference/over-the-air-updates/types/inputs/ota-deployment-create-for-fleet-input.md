---
title: "OtaDeploymentCreateForFleetInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-create-for-fleet-input"
bounded_context: "Over-the-Air Updates"
kind: "inputs"
experimental: false
deprecated: false
---

# OtaDeploymentCreateForFleetInput

Input for creating an OTA deployment for all devices of a single fleet.

### Member Of

[`otaDeploymentCreateForFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-create-for-fleet.md) mutation

```graphql
input OtaDeploymentCreateForFleetInput {
  assignments: [OtaDeploymentAssignmentInput!]!
  fleetId: ID!
}
```

### Fields

#### `assignments` · [`[OtaDeploymentAssignmentInput!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-assignment-input.md) non-null input

The packages to assign per hardware identifier, at least one.

#### `fleetId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the target fleet.
