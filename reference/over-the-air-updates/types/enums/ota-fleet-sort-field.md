---
title: "OtaFleetSortField"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/enums/ota-fleet-sort-field"
bounded_context: "Over-the-Air Updates"
kind: "enums"
experimental: true
deprecated: false
---

# OtaFleetSortField

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

The field to sort OTA fleets by. Fleets are always sorted in ascending order.

### Member Of

[`ota.fleet.list`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/operations/queries/ota/fleet/list.md) query

```graphql
enum OtaFleetSortField {
  CREATED_AT
  NAME
}
```

### Values

#### `CREATED_AT`

Sorts by the creation date and time.

#### `NAME`

Sorts by the fleet name.
