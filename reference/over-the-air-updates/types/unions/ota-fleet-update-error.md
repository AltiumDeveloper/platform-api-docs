---
title: "OtaFleetUpdateError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-update-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaFleetUpdateError

Errors that may occur when updating an OTA fleet.

### Member Of

[`OtaFleetUpdatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-update-payload.md) object

```graphql
union OtaFleetUpdateError = OtaNotFoundError | OtaValidationError | OtaAlreadyExistsError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.

#### [`OtaValidationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-validation-error.md) object

An error that occurs when an OTA input fails validation.

#### [`OtaAlreadyExistsError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-already-exists-error.md) object

An error that occurs when an OTA resource with the same unique key already exists.
