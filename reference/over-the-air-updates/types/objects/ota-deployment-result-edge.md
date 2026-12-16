---
title: "OtaDeploymentResultEdge"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result-edge"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeploymentResultEdge

An edge in a connection of OTA deployment results.

### Member Of

[`OtaDeploymentResultConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result-connection.md) object

```graphql
type OtaDeploymentResultEdge {
  cursor: String!
  node: OtaDeploymentResult!
}
```

### Fields

#### `cursor` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

A cursor for use in pagination.

#### `node` · [`OtaDeploymentResult!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result.md) non-null object

The item at the end of the edge.
