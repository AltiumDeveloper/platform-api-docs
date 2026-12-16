---
title: "otaFleetUpdate"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-update"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaFleetUpdate

Updates the name of an OTA fleet.

### Type

#### [`OtaFleetUpdatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-update-payload.md) object

The result of updating an OTA fleet.

```graphql
otaFleetUpdate(
  input: OtaFleetUpdateInput!
): OtaFleetUpdatePayload!
```

### Arguments

#### `input` · [`OtaFleetUpdateInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-update-input.md) non-null input

Input for updating an OTA fleet.
