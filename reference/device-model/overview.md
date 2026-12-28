---
title: "Device Model"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/overview"
bounded_context: "Device Model"
kind: "overview"
experimental: false
deprecated: false
---

# Device Model

Embedded device models (digital twins) with their address maps, registers, peripherals, pins and ports.

For AI assistants: [llms.txt](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/llms.txt) · [schema slice](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/schema.graphql) · [all types](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types.txt)

## Common Data Model

- [Device Model](https://altiumdeveloper.github.io/cdm/subsets/deviceModel/) — Models an embedded device (e.g. an MCU), which the CDM calls a digital twin: its processors; its address map with memories, registers, bit fields and their enumerated values; its peripherals with their instances, modes and configurations; and its pins and ports with the alternative functions of each port. A configured device model filters the full model to one device configuration, which in the product is edited on a hardware component in an ESD document.

## Entities

API types in this bounded context that represent Common Data Model (CDM) entities. The IRI is the entity's stable identifier in the CDM.

| API type | CDM entity |
| - | - |
| [`DmFullStackDeviceModel`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-full-stack-device-model.md) | [FullStackDeviceModel](https://w3id.org/altium/cdm/deviceModel/FullStackDeviceModel) [`https://w3id.org/altium/cdm/deviceModel/FullStackDeviceModel`](https://w3id.org/altium/cdm/deviceModel/FullStackDeviceModel) |

## Contents

| Kind | Items | Experimental |
| - | - | - |
| Queries | 11 | 11 |
| Mutations | 9 | 9 |
| Objects | 79 | 79 |
| Inputs | 11 | 11 |
| Enums | 1 | 1 |
