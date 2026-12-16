---
title: "otaFleetDelete"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-delete"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaFleetDelete

Deletes an OTA fleet without deleting its devices.

### Type

#### [`OtaFleetDeletePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-delete-payload.md) object

The result of deleting an OTA fleet.

```graphql
otaFleetDelete(
  input: OtaFleetDeleteInput!
): OtaFleetDeletePayload!
```

### Arguments

#### `input` · [`OtaFleetDeleteInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-delete-input.md) non-null input

Input for deleting an OTA fleet.
