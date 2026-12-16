---
title: "OtaFleetUpdatePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-update-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaFleetUpdatePayload

The result of updating an OTA fleet.

### Returned By

[`otaFleetUpdate`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-update.md) mutation

```graphql
type OtaFleetUpdatePayload {
  errors: [OtaFleetUpdateError!]
  fleet: OtaFleet
}
```

### Fields

#### `errors` · [`[OtaFleetUpdateError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-update-error.md) list union

Errors that occurred during the operation.

#### `fleet` · [`OtaFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) object

The updated fleet.
