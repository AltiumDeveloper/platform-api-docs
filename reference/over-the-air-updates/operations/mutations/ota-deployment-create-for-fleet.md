---
title: "otaDeploymentCreateForFleet"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-create-for-fleet"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaDeploymentCreateForFleet

Creates an OTA deployment for all devices of a fleet.

### Type

#### [`OtaDeploymentCreateForFleetPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-create-for-fleet-payload.md) object

The result of creating an OTA deployment for a fleet.

```graphql
otaDeploymentCreateForFleet(
  input: OtaDeploymentCreateForFleetInput!
): OtaDeploymentCreateForFleetPayload!
```

### Arguments

#### `input` · [`OtaDeploymentCreateForFleetInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-deployment-create-for-fleet-input.md) non-null input

Input for creating an OTA deployment for a fleet.
