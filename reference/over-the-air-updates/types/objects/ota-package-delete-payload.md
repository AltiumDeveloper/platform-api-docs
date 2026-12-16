---
title: "OtaPackageDeletePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-delete-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaPackageDeletePayload

The result of deleting an OTA package.

### Returned By

[`otaPackageDelete`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-package-delete.md) mutation

```graphql
type OtaPackageDeletePayload {
  deletedPackageId: ID
  errors: [OtaPackageDeleteError!]
}
```

### Fields

#### `deletedPackageId` · [`ID`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) scalar

The identifier of the deleted package.

#### `errors` · [`[OtaPackageDeleteError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-package-delete-error.md) list union

Errors that occurred during the operation.
