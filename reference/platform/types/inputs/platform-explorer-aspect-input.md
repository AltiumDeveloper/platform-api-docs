---
title: "PlatformExplorerAspectInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-aspect-input"
bounded_context: "Platform"
kind: "inputs"
experimental: false
deprecated: false
---

# PlatformExplorerAspectInput

### Member Of

[`PlatformExplorerSetAspectsInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-set-aspects-input.md) input

```graphql
input PlatformExplorerAspectInput {
  computedAt: DateTime!
  key: String!
  requiredOperation: String
  value: PlatformExplorerAspectValueInput
}
```

### Fields

#### `computedAt` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

When the value was calculated; not in the future. A value never replaces one calculated later, also after a clear, so a repeated or late call changes nothing.

#### `key` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Key of the aspect, '\<namespace>.\<name>': at most 64 characters, ASCII letters, digits, '\_' and '-'. A key keeps the type of its first value; to change the type, use a new key.

#### `requiredOperation` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

Identifier (GUID) of the operation permission a user needs to see the value. When not set, everyone who can see the entity sees it. Users without the permission see that the value exists, but not the value.

#### `value` · [`PlatformExplorerAspectValueInput`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/inputs/platform-explorer-aspect-value-input.md) input

The value, or null to clear it. To keep showing the last known value, leave the aspect out of the call instead.
