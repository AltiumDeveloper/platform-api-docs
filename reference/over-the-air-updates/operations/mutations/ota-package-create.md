---
title: "otaPackageCreate"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-package-create"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaPackageCreate

Registers a new OTA package from a binary uploaded to the Nexar file service.

### Type

#### [`OtaPackageCreatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-create-payload.md) object

The result of registering an OTA package.

```graphql
otaPackageCreate(
  input: OtaPackageCreateInput!
): OtaPackageCreatePayload!
```

### Arguments

#### `input` · [`OtaPackageCreateInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-package-create-input.md) non-null input

Input for registering a new OTA package.
