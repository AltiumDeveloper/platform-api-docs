---
title: "PlatformExplorerMoneyInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-money-input"
bounded_context: "Platform"
kind: "inputs"
experimental: false
deprecated: false
---

# PlatformExplorerMoneyInput

### Member Of

[`PlatformExplorerAspectValueInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-aspect-value-input.md) input

```graphql
input PlatformExplorerMoneyInput {
  amount: Decimal!
  currency: String!
  sortAmountUsd: Decimal
}
```

### Fields

#### `amount` · [`Decimal!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/decimal.md) non-null scalar

The amount users see, in the given currency.

#### `currency` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

ISO 4217 code in upper case, e.g. EUR.

#### `sortAmountUsd` · [`Decimal`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/decimal.md) scalar

The amount in US dollars, used for sorting. Without it the value sorts as having no value.
