---
title: "PlatformExplorerAspectValueInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-aspect-value-input"
bounded_context: "Platform"
kind: "inputs"
experimental: false
deprecated: false
---

# PlatformExplorerAspectValueInput

Exactly one of the fields; it also sets the type of the value. Numbers and amounts have at most 12 digits before the decimal point, and up to 6 decimals are kept.

### Member Of

[`PlatformExplorerAspectInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-aspect-input.md) input

```graphql
input PlatformExplorerAspectValueInput {
  money: PlatformExplorerMoneyInput
  number: Decimal
  text: String
}
```

### Fields

#### `money` · [`PlatformExplorerMoneyInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-money-input.md) input

An amount of money, shown in its own currency and sorted by its amount in US dollars.

#### `number` · [`Decimal`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/decimal.md) scalar

A number, sorted as a number.

#### `text` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

A text of 1 to 1000 characters, sorted alphabetically.
