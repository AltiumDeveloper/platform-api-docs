---
title: "OtaFleetDeleteError"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/unions/ota-fleet-delete-error"
bounded_context: "Over-the-Air Updates"
kind: "unions"
experimental: false
deprecated: false
---

# OtaFleetDeleteError

Errors that may occur when deleting an OTA fleet.

### Member Of

[`OtaFleetDeletePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-delete-payload.md) object

```graphql
union OtaFleetDeleteError = OtaNotFoundError
```

### Possible types

#### [`OtaNotFoundError`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-not-found-error.md) object

An error that occurs when a referenced OTA resource does not exist.
