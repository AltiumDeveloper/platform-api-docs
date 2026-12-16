---
title: "otaFleetCreate"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/mutations/ota-fleet-create"
bounded_context: "Over-the-Air Updates"
kind: "mutations"
experimental: false
deprecated: false
---

# otaFleetCreate

Creates a new OTA fleet in the current workspace.

### Type

#### [`OtaFleetCreatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-create-payload.md) object

The result of creating an OTA fleet.

```graphql
otaFleetCreate(
  input: OtaFleetCreateInput!
): OtaFleetCreatePayload!
```

### Arguments

#### `input` · [`OtaFleetCreateInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/inputs/ota-fleet-create-input.md) non-null input

Input for creating a new OTA fleet.
