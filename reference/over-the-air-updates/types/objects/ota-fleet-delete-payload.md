---
title: "OtaFleetDeletePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-delete-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaFleetDeletePayload

The result of deleting an OTA fleet.

### Returned By

[`otaFleetDelete`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-delete.md) mutation

```graphql
type OtaFleetDeletePayload {
  deletedFleetId: ID
  errors: [OtaFleetDeleteError!]
}
```

### Fields

#### `deletedFleetId` · [`ID`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) scalar

The identifier of the deleted fleet.

#### `errors` · [`[OtaFleetDeleteError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-delete-error.md) list union

Errors that occurred during the operation.
