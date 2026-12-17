---
title: "Procurement"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/procurement/overview"
bounded_context: "Procurement"
kind: "overview"
experimental: false
deprecated: false
---

# Procurement

Managed BOMs, BOM releases and BOM items.

For AI assistants: [llms.txt](https://altiumdeveloper.github.io/platform-api-docs/reference/procurement/llms.txt) · [schema slice](https://altiumdeveloper.github.io/platform-api-docs/reference/procurement/schema.graphql) · [all types](https://altiumdeveloper.github.io/platform-api-docs/reference/procurement/types.txt)

## Common Data Model

- [Procurement](https://altiumdeveloper.github.io/cdm/subsets/procurement/) — Models bills of materials: BOMs kept in a Workspace and worked on in the BOM Portal (managed and consolidated BOMs) with their releases, global BOMs, which are not tied to a Workspace, and BOM lines with their alternate and substitute parts and the issues found when a BOM is analysed. It corresponds to the Altium 365 BOM Portal.

## Entities

API types in this bounded context that represent Common Data Model (CDM) entities. The IRI is the entity's stable identifier in the CDM.

| API type | CDM entity |
| - | - |
| [`BomRelease`](https://altiumdeveloper.github.io/platform-api-docs/reference/procurement/types/objects/bom-release.md) | [BOM Release](https://w3id.org/altium/cdm/procurement/BomRelease) [`https://w3id.org/altium/cdm/procurement/BomRelease`](https://w3id.org/altium/cdm/procurement/BomRelease) |
| [`BomWip`](https://altiumdeveloper.github.io/platform-api-docs/reference/procurement/types/objects/bom-wip.md) | [BOM WIP](https://w3id.org/altium/cdm/procurement/BomWIP) [`https://w3id.org/altium/cdm/procurement/BomWIP`](https://w3id.org/altium/cdm/procurement/BomWIP) |

## Entry points

Look up entities by identifier:

- [`bomBomById`](https://altiumdeveloper.github.io/platform-api-docs/reference/procurement/operations/queries/bom-bom-by-id.md)

## Contents

| Kind | Items | Experimental |
| - | - | - |
| Queries | 2 | 0 |
| Mutations | 3 | 0 |
| Objects | 47 | 0 |
| Inputs | 19 | 0 |
| Enums | 4 | 0 |
| Interfaces | 5 | 0 |
| Unions | 2 | 0 |
