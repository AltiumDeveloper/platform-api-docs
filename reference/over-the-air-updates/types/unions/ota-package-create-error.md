---
title: "OtaPackageCreateError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-package-create-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaPackageCreateError

Errors that may occur when registering an OTA package.

### Member Of

[`OtaPackageCreatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-create-payload.md) object

```graphql
union OtaPackageCreateError = OtaNotFoundError | OtaValidationError | OtaAlreadyExistsError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.

#### [`OtaValidationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-validation-error.md) object

An error that occurs when an OTA input fails validation.

#### [`OtaAlreadyExistsError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-already-exists-error.md) object

An error that occurs when an OTA resource with the same unique key already exists.
