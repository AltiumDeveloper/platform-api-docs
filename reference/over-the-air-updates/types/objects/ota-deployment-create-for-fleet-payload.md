---
title: "OtaDeploymentCreateForFleetPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-create-for-fleet-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeploymentCreateForFleetPayload

The result of creating an OTA deployment for a fleet.

### Returned By

[`otaDeploymentCreateForFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-deployment-create-for-fleet.md) mutation

```graphql
type OtaDeploymentCreateForFleetPayload {
  deployment: OtaDeployment
  errors: [OtaDeploymentCreateForFleetError!]
}
```

### Fields

#### `deployment` · [`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) object

The created deployment.

#### `errors` · [`[OtaDeploymentCreateForFleetError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-deployment-create-for-fleet-error.md) list union

Errors that occurred during the operation.
