---
title: "OtaPackageCreatePayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-create-payload"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaPackageCreatePayload

The result of registering an OTA package.

### Returned By

[`otaPackageCreate`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-package-create.md) mutation

```graphql
type OtaPackageCreatePayload {
  errors: [OtaPackageCreateError!]
  package: OtaPackage
}
```

### Fields

#### `errors` · [`[OtaPackageCreateError!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-package-create-error.md) list union

Errors that occurred during the operation.

#### `package` · [`OtaPackage`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) object

The registered package.
