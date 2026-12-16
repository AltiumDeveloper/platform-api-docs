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
| [`DmAddressBlock`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-address-block.md) | [AddressBlock](https://w3id.org/altium/cdm/deviceModel/AddressBlock) [`https://w3id.org/altium/cdm/deviceModel/AddressBlock`](https://w3id.org/altium/cdm/deviceModel/AddressBlock) |
| [`DmAddressMapModel`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-address-map-model.md) | [AddressMap](https://w3id.org/altium/cdm/deviceModel/AddressMap) [`https://w3id.org/altium/cdm/deviceModel/AddressMap`](https://w3id.org/altium/cdm/deviceModel/AddressMap) |
| [`DmAddressSegment`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-address-segment.md) | [AddressSegment](https://w3id.org/altium/cdm/deviceModel/AddressSegment) [`https://w3id.org/altium/cdm/deviceModel/AddressSegment`](https://w3id.org/altium/cdm/deviceModel/AddressSegment) |
| [`DmAmFieldEnum`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-am-field-enum.md) | [FieldEnum](https://w3id.org/altium/cdm/deviceModel/FieldEnum) [`https://w3id.org/altium/cdm/deviceModel/FieldEnum`](https://w3id.org/altium/cdm/deviceModel/FieldEnum) |
| [`DmAmMemory`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-am-memory.md) | [Memory](https://w3id.org/altium/cdm/deviceModel/Memory) [`https://w3id.org/altium/cdm/deviceModel/Memory`](https://w3id.org/altium/cdm/deviceModel/Memory) |
| [`DmAmRegister`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-am-register.md) | [Register](https://w3id.org/altium/cdm/deviceModel/Register) [`https://w3id.org/altium/cdm/deviceModel/Register`](https://w3id.org/altium/cdm/deviceModel/Register) |
| [`DmAmRegisterField`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-am-register-field.md) | [RegisterField](https://w3id.org/altium/cdm/deviceModel/RegisterField) [`https://w3id.org/altium/cdm/deviceModel/RegisterField`](https://w3id.org/altium/cdm/deviceModel/RegisterField) |
| [`DmConfigDependency`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-config-dependency.md) | [PortConfigurationDependency](https://w3id.org/altium/cdm/deviceModel/PortConfigurationDependency) [`https://w3id.org/altium/cdm/deviceModel/PortConfigurationDependency`](https://w3id.org/altium/cdm/deviceModel/PortConfigurationDependency) |
| [`DmConfigEnumValue`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-config-enum-value.md) | [PortConfigurationEnumValue](https://w3id.org/altium/cdm/deviceModel/PortConfigurationEnumValue) [`https://w3id.org/altium/cdm/deviceModel/PortConfigurationEnumValue`](https://w3id.org/altium/cdm/deviceModel/PortConfigurationEnumValue) |
| [`DmDeviceModelAsConfigured`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-device-model-as-configured.md) | [ConfiguredDeviceModel](https://w3id.org/altium/cdm/deviceModel/ConfiguredDeviceModel) [`https://w3id.org/altium/cdm/deviceModel/ConfiguredDeviceModel`](https://w3id.org/altium/cdm/deviceModel/ConfiguredDeviceModel) |
| [`DmFullStackDeviceModel`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-full-stack-device-model.md) | [FullStackDeviceModel](https://w3id.org/altium/cdm/deviceModel/FullStackDeviceModel) [`https://w3id.org/altium/cdm/deviceModel/FullStackDeviceModel`](https://w3id.org/altium/cdm/deviceModel/FullStackDeviceModel) |
| [`DmPeripheral`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-peripheral.md) | [Peripheral](https://w3id.org/altium/cdm/deviceModel/Peripheral) [`https://w3id.org/altium/cdm/deviceModel/Peripheral`](https://w3id.org/altium/cdm/deviceModel/Peripheral) |
| [`DmPeripheralInstance`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-peripheral-instance.md) | [PeripheralInstance](https://w3id.org/altium/cdm/deviceModel/PeripheralInstance) [`https://w3id.org/altium/cdm/deviceModel/PeripheralInstance`](https://w3id.org/altium/cdm/deviceModel/PeripheralInstance) |
| [`DmPeripheralMode`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-peripheral-mode.md) | [PeripheralMode](https://w3id.org/altium/cdm/deviceModel/PeripheralMode) [`https://w3id.org/altium/cdm/deviceModel/PeripheralMode`](https://w3id.org/altium/cdm/deviceModel/PeripheralMode) |
| [`DmPin`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-pin.md) | [Pin](https://w3id.org/altium/cdm/deviceModel/Pin) [`https://w3id.org/altium/cdm/deviceModel/Pin`](https://w3id.org/altium/cdm/deviceModel/Pin) |
| [`DmPort`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-port.md) | [Port](https://w3id.org/altium/cdm/deviceModel/Port) [`https://w3id.org/altium/cdm/deviceModel/Port`](https://w3id.org/altium/cdm/deviceModel/Port) |
| [`DmPortConfiguration`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-port-configuration.md) | [PortConfiguration](https://w3id.org/altium/cdm/deviceModel/PortConfiguration) [`https://w3id.org/altium/cdm/deviceModel/PortConfiguration`](https://w3id.org/altium/cdm/deviceModel/PortConfiguration) |
| [`DmPortConnection`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-port-connection.md) | [PortConnection](https://w3id.org/altium/cdm/deviceModel/PortConnection) [`https://w3id.org/altium/cdm/deviceModel/PortConnection`](https://w3id.org/altium/cdm/deviceModel/PortConnection) |
| [`DmPortFunction`](https://altiumdeveloper.github.io/platform-api-docs/reference/device-model/types/objects/dm-port-function.md) | [PortFunction](https://w3id.org/altium/cdm/deviceModel/PortFunction) [`https://w3id.org/altium/cdm/deviceModel/PortFunction`](https://w3id.org/altium/cdm/deviceModel/PortFunction) |

## Contents

| Kind | Items | Experimental |
| - | - | - |
| Queries | 11 | 11 |
| Mutations | 9 | 9 |
| Objects | 79 | 79 |
| Inputs | 11 | 11 |
| Enums | 1 | 1 |
