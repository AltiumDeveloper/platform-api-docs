---
title: "OtaFleet"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaFleet

A named group of OTA devices managed and updated together.

### Common Data Model

- [Fleet](https://w3id.org/altium/cdm/ota/Fleet) — Fleet represents a named group of devices managed and updated together.

  - IRI: [`https://w3id.org/altium/cdm/ota/Fleet`](https://w3id.org/altium/cdm/ota/Fleet)
  - GRID: `grid:workspace:{workspace-id}:ota:fleet/{id}`

### Returned By

[`ota.fleet.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/by-id.md) query · [`ota.fleet.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/by-ids.md) query

### Member Of

[`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) object · [`OtaFleetAddDevicesPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-add-devices-payload.md) object · [`OtaFleetConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-connection.md) object · [`OtaFleetCreatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-create-payload.md) object · [`OtaFleetEdge`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-edge.md) object · [`OtaFleetRemoveDevicesPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-remove-devices-payload.md) object · [`OtaFleetUpdatePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet-update-payload.md) object

```graphql
type OtaFleet {
  createdAt: DateTime
  devices(
    after: String
    before: String
    first: Int
    last: Int
  ): OtaDeviceConnection
  id: ID!
  name: String!
}
```

### Fields

#### `createdAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the fleet was created, in UTC.

#### `devices` · [`OtaDeviceConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-connection.md) object

Returns a page of the devices in the fleet. Use this field to list the devices of a fleet. A device can be a member of several fleets.

##### `after` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the elements in the list that come after the specified cursor.

##### `before` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Returns the elements in the list that come before the specified cursor.

##### `first` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

Returns the first \_n\_ elements from the list.

##### `last` · [`Int`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/int.md) scalar

Returns the last \_n\_ elements from the list.

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The unique identifier of the fleet.

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The name of the fleet.
