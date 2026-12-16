---
title: "Over-the-Air Updates"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/overview"
bounded_context: "Over-the-Air Updates"
kind: "overview"
experimental: false
deprecated: false
---

# Over-the-Air Updates

Devices, fleets, update packages, deployments and their results, and device metrics for over-the-air firmware updates.

For AI assistants: [llms.txt](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/llms.txt) · [schema slice](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/schema.graphql) · [all types](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types.txt)

## Common Data Model

- [Over-the-Air Updates](https://altiumdeveloper.github.io/cdm/subsets/ota/) — Models over-the-air (OTA) firmware and software updates: devices with the packages installed on them, fleets that group devices, packages with their version, size, checksums and target hardware, deployments that request packages to be rolled out to a device or fleet, the deployment results that record the outcome on each targeted device, and the metrics reported by devices. All classes are experimental.

## Entities

API types in this bounded context that represent Common Data Model (CDM) entities. The IRI is the entity's stable identifier in the CDM.

| API type | CDM entity |
| - | - |
| [`OtaDeployment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment.md) | [Deployment](https://w3id.org/altium/cdm/ota/Deployment) [`https://w3id.org/altium/cdm/ota/Deployment`](https://w3id.org/altium/cdm/ota/Deployment) |
| [`OtaDeploymentAssignment`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-assignment.md) | [Deployment Assignment](https://w3id.org/altium/cdm/ota/DeploymentAssignment) [`https://w3id.org/altium/cdm/ota/DeploymentAssignment`](https://w3id.org/altium/cdm/ota/DeploymentAssignment) |
| [`OtaDeploymentResult`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-deployment-result.md) | [Deployment Result](https://w3id.org/altium/cdm/ota/DeploymentResult) [`https://w3id.org/altium/cdm/ota/DeploymentResult`](https://w3id.org/altium/cdm/ota/DeploymentResult) |
| [`OtaDevice`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device.md) | [Device](https://w3id.org/altium/cdm/ota/Device) [`https://w3id.org/altium/cdm/ota/Device`](https://w3id.org/altium/cdm/ota/Device) |
| [`OtaDeviceMetrics`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-device-metrics.md) | [Device Metrics](https://w3id.org/altium/cdm/ota/DeviceMetrics) [`https://w3id.org/altium/cdm/ota/DeviceMetrics`](https://w3id.org/altium/cdm/ota/DeviceMetrics) |
| [`OtaFleet`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-fleet.md) | [Fleet](https://w3id.org/altium/cdm/ota/Fleet) [`https://w3id.org/altium/cdm/ota/Fleet`](https://w3id.org/altium/cdm/ota/Fleet) |
| [`OtaMetricDataPoint`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-metric-data-point.md) | [Metric Data Point](https://w3id.org/altium/cdm/ota/MetricDataPoint) [`https://w3id.org/altium/cdm/ota/MetricDataPoint`](https://w3id.org/altium/cdm/ota/MetricDataPoint) |
| [`OtaMetricSeries`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-metric-series.md) | [Metric Series](https://w3id.org/altium/cdm/ota/MetricSeries) [`https://w3id.org/altium/cdm/ota/MetricSeries`](https://w3id.org/altium/cdm/ota/MetricSeries) |
| [`OtaPackage`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) | [Package](https://w3id.org/altium/cdm/ota/Package) [`https://w3id.org/altium/cdm/ota/Package`](https://w3id.org/altium/cdm/ota/Package) |
| [`OtaPackageHash`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-hash.md) | [Package Hash](https://w3id.org/altium/cdm/ota/PackageHash) [`https://w3id.org/altium/cdm/ota/PackageHash`](https://w3id.org/altium/cdm/ota/PackageHash) |

## Entry points

Look up entities by identifier:

- [`ota.deployment.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment/by-id.md)
- [`ota.deployment.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment/by-ids.md)
- [`ota.deploymentResult.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment-result/by-id.md)
- [`ota.deploymentResult.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/deployment-result/by-ids.md)
- [`ota.device.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/device/by-id.md)
- [`ota.device.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/device/by-ids.md)
- [`ota.fleet.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/by-id.md)
- [`ota.fleet.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/by-ids.md)
- [`ota.package.byId`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/by-id.md)
- [`ota.package.byIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/package/by-ids.md)

## Contents

| Kind | Items | Experimental |
| - | - | - |
| Queries | 15 | 2 |
| Mutations | 12 | 0 |
| Objects | 39 | 3 |
| Inputs | 18 | 1 |
| Enums | 4 | 4 |
| Unions | 11 | 0 |
