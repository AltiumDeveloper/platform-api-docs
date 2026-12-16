---
title: "ota.deploymentResult.byIds"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment-result/by-ids"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.deploymentResult.byIds

Returns the OTA deployment results with the given identifiers, in the same order.

### Type

#### [`OtaDeploymentResult`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result.md) object

The outcome of an OTA deployment on one target device. It is updated from the reports of the device as the update progresses.

```graphql
ota {
  deploymentResult {
    byIds(
      ids: [ID!]!
    ): [OtaDeploymentResult]!
  }
}
```

### Arguments

#### `ids` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifiers of the deployment results.
