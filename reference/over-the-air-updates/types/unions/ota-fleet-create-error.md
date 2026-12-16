---
title: "OtaFleetCreateError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-create-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaFleetCreateError

Errors that may occur when creating an OTA fleet.

### Member Of

[`OtaFleetCreatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-create-payload.md) object

```graphql
union OtaFleetCreateError = OtaValidationError | OtaAlreadyExistsError
```

### Possible types

#### [`OtaValidationError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-validation-error.md) object

An error that occurs when an OTA input fails validation.

#### [`OtaAlreadyExistsError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-already-exists-error.md) object

An error that occurs when an OTA resource with the same unique key already exists.
