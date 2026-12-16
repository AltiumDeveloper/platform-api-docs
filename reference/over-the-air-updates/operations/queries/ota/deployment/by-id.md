---
title: "ota.deployment.byId"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment/by-id"
bounded_context: "Over-the-Air Updates"
kind: "queries"
experimental: false
deprecated: false
---

# ota.deployment.byId

Returns the OTA deployment with the given identifier.

### Type

#### [`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) object

An OTA update request that assigns packages to the ECUs of a single device or of all devices in a fleet. Each target device reports its outcome as a separate deployment result.

```graphql
ota {
  deployment {
    byId(
      id: ID!
    ): OtaDeployment
  }
}
```

### Arguments

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The identifier of the deployment.
