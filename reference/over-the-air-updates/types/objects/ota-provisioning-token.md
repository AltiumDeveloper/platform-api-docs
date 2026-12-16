---
title: "OtaProvisioningToken"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-provisioning-token"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaProvisioningToken

A short-lived token and the endpoints a device uses to register itself.

### Member Of

[`OtaProvisioningTokenCreatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-provisioning-token-create-payload.md) object

```graphql
type OtaProvisioningToken {
  gatewayUrl: String!
  provisioningUrl: String!
  token: String!
}
```

### Fields

#### `gatewayUrl` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The device gateway URL the registered device connects to.

#### `provisioningUrl` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The URL the device calls with the token to register itself.

#### `token` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The short-lived provisioning token.
