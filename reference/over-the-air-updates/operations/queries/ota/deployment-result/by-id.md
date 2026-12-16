---
title: "ota.deploymentResult.byId"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment-result/by-id"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.deploymentResult.byId

Returns the OTA deployment result with the given identifier.

### Type

#### [`OtaDeploymentResult`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result.md) object

The outcome of an OTA deployment on one target device. It is updated from the reports of the device as the update progresses.

```graphql
ota {
  deploymentResult {
    byId(
      id: ID!
    ): OtaDeploymentResult
  }
}
```

### Arguments

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the deployment result.
