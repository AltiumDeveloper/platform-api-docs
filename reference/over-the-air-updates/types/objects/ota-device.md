---
title: "OtaDevice"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaDevice

A physical unit registered for OTA updates, consisting of one primary ECU and optional secondary ECUs.

### Common Data Model

- [Device](https://w3id.org/altium/cdm/ota/Device) — Device represents a physical unit registered for OTA updates. A device consists of one primary ECU and optional secondary ECUs, and may belong to fleets.

  - IRI: [`https://w3id.org/altium/cdm/ota/Device`](https://w3id.org/altium/cdm/ota/Device)
  - GRID: `grid:workspace:{workspace-id}:ota:device/{id}`

### Returned By

[`ota.device.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/device/by-id.md) query · [`ota.device.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/device/by-ids.md) query

### Member Of

[`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) object · [`OtaDeploymentResult`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result.md) object · [`OtaDeviceConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-connection.md) object · [`OtaDeviceEdge`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-edge.md) object · [`OtaDeviceMetrics`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-metrics.md) object

```graphql
type OtaDevice {
  activatedAt: DateTime
  createdAt: DateTime
  deviceId: String
  hardwareId: String
  id: ID!
  lastSeenAt: DateTime
  lastUpdatedAt: DateTime
  name: String
  packages: [OtaPackage!]
  status: OtaDeviceStatus
}
```

### Fields

#### `activatedAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the device first connected, in UTC. Absent while the device has never connected.

#### `createdAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the device was registered, in UTC.

#### `deviceId` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The device-side identifier provided at provisioning.

#### `hardwareId` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The hardware type of the whole device, such as the board type, as reported by the provider. It is not matched against package hardware identifiers.

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

The unique identifier of the device.

#### `lastSeenAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the device last connected, in UTC. Absent while the device has never connected.

#### `lastUpdatedAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

The date and time the device was last updated, in UTC. Absent while the device has never been updated.

#### `name` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

The name of the device.

#### `packages` · [`[OtaPackage!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) list object

The registered packages installed on the device, when known.

#### `status` · [`OtaDeviceStatus`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-device-status.md) enum **EXPERIMENTAL**

The current OTA update status of the device, set by the provider.
