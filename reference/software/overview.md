---
title: "Software"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/overview"
bounded_context: "Software"
kind: "overview"
experimental: false
deprecated: false
---

# Software

Embedded software projects, device configurations and their revisions, AI models and simulations.

Concepts: see the **Software** bounded context in the [Common Data Model](https://altiumdeveloper.github.io/cdm/subsets/software/)

For AI assistants: [llms.txt](https://altiumdeveloper.github.io/platform-api-docs/reference/software/llms.txt) · [schema slice](https://altiumdeveloper.github.io/platform-api-docs/reference/software/schema.graphql) · [all types](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types.txt)

## Entities

API types in this bounded context that represent Common Data Model (CDM) entities. The IRI is the entity's stable identifier in the CDM.

| API type | CDM entity |
| - | - |
| [`SftDevCfgDeviceConfiguration`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-dev-cfg-device-configuration.md) | [Device Configuration](https://w3id.org/altium/cdm/software/DeviceConfiguration) [`https://w3id.org/altium/cdm/software/DeviceConfiguration`](https://w3id.org/altium/cdm/software/DeviceConfiguration) |
| [`SftDevCfgDeviceConfigurationRevision`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-dev-cfg-device-configuration-revision.md) | [Device Configuration Revision](https://w3id.org/altium/cdm/software/DeviceConfigurationRevision) [`https://w3id.org/altium/cdm/software/DeviceConfigurationRevision`](https://w3id.org/altium/cdm/software/DeviceConfigurationRevision) |
| [`SftSoftwareProject`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-software-project.md) | [Software Project](https://w3id.org/altium/cdm/software/SoftwareProject) [`https://w3id.org/altium/cdm/software/SoftwareProject`](https://w3id.org/altium/cdm/software/SoftwareProject) |

## Entry points

Look up entities by identifier:

- [`sftAIModelById`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-aimodel-by-id.md)
- [`sftAIModelsByIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-aimodels-by-ids.md)
- [`sftDevCfgDeviceConfigurationById`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-dev-cfg-device-configuration-by-id.md)
- [`sftDevCfgDeviceConfigurationRevisionById`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-dev-cfg-device-configuration-revision-by-id.md)
- [`sftDevCfgDeviceConfigurationRevisionsByIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-dev-cfg-device-configuration-revisions-by-ids.md)
- [`sftDevCfgDeviceConfigurationsByIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-dev-cfg-device-configurations-by-ids.md)
- [`sftSimSimulationById`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-sim-simulation-by-id.md)
- [`sftSimSimulationsByIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-sim-simulations-by-ids.md)
- [`sftSoftwareProjectById`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-software-project-by-id.md)
- [`sftSoftwareProjectsByIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-software-projects-by-ids.md)

## Contents

| Kind | Items | Experimental |
| - | - | - |
| Queries | 15 | 0 |
| Mutations | 26 | 0 |
| Objects | 34 | 0 |
| Inputs | 29 | 0 |
| Enums | 3 | 0 |
