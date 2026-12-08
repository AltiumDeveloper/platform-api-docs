---
title: "DesWorkspaceUserTag"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/des-workspace-user-tag"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# DesWorkspaceUserTag

A tag describing the kind of user (e.g. guest, digital).

### Member Of

[`DesWorkspaceUser`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/des-workspace-user.md) object

```graphql
type DesWorkspaceUserTag {
  hrid: String!
  name: String!
}
```

### Fields

#### `hrid` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Stable lower-case identifier of the tag, e.g. digital.

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Fallback display name, for when the client has no localization for the tag.
