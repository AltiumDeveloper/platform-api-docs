---
title: "OtaFleetCreatePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-create-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaFleetCreatePayload

The result of creating an OTA fleet.

### Returned By

[`otaFleetCreate`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-create.md) mutation

```graphql
type OtaFleetCreatePayload {
  errors: [OtaFleetCreateError!]
  fleet: OtaFleet
}
```

### Fields

#### `errors` · [`[OtaFleetCreateError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-create-error.md) list union

Errors that occurred during the operation.

#### `fleet` · [`OtaFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) object

The created fleet.
