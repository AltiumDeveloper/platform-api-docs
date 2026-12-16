---
title: "OtaProvisioningTokenCreatePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-provisioning-token-create-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaProvisioningTokenCreatePayload

The result of creating an OTA provisioning token.

### Returned By

[`otaProvisioningTokenCreate`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-provisioning-token-create.md) mutation

```graphql
type OtaProvisioningTokenCreatePayload {
  provisioningToken: OtaProvisioningToken
}
```

### Fields

#### `provisioningToken` · [`OtaProvisioningToken`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-provisioning-token.md) object

The created provisioning token.
