---
title: "OtaDeploymentEdge"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-edge"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDeploymentEdge

An edge in a connection of OTA deployments.

### Member Of

[`OtaDeploymentConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-connection.md) object

```graphql
type OtaDeploymentEdge {
  cursor: String!
  node: OtaDeployment!
}
```

### Fields

#### `cursor` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

A cursor for use in pagination.

#### `node` · [`OtaDeployment!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) non-null object

The item at the end of the edge.
