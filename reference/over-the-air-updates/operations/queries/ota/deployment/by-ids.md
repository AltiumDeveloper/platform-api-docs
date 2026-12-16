---
title: "ota.deployment.byIds"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment/by-ids"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.deployment.byIds

Returns the OTA deployments with the given identifiers, in the same order.

### Type

#### [`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) object

An OTA update request that assigns packages to the ECUs of a single device or of all devices in a fleet. Each target device reports its outcome as a separate deployment result.

```graphql
ota {
  deployment {
    byIds(
      ids: [ID!]!
    ): [OtaDeployment]!
  }
}
```

### Arguments

#### `ids` · [`[ID!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifiers of the deployments.
