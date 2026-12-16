---
title: "otaPackageDelete"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-package-delete"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaPackageDelete

Deletes an OTA package.

### Type

#### [`OtaPackageDeletePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-delete-payload.md) object

The result of deleting an OTA package.

```graphql
otaPackageDelete(
  input: OtaPackageDeleteInput!
): OtaPackageDeletePayload!
```

### Arguments

#### `input` · [`OtaPackageDeleteInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-package-delete-input.md) non-null input

Input for deleting an OTA package.
