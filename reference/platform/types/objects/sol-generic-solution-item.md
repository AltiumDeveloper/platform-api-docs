---
title: "SolGenericSolutionItem"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/sol-generic-solution-item"
bounded_context: "Platform"
kind: "objects"
experimental: false
deprecated: false
---

# SolGenericSolutionItem

### Member Of

[`SolSolution`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/sol-solution.md) object

```graphql
type SolGenericSolutionItem {
  createdAt: DateTime!
  description: String
  entityType: String!
  id: ID!
  itemGuid: String!
  modifiedAt: DateTime
  name: String!
  owner: DesWorkspaceUser
  previewUrl: String
  tilePreviewUrl: String
  url: String!
}
```

### Fields

#### `createdAt` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar

#### `description` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

#### `entityType` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Explorer entity type of the item, for example 'Software'.

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

#### `itemGuid` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Vault GUID of the item. It can differ from the last part of the id, for example for requirements projects.

#### `modifiedAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Display name of the item.

#### `owner` · [`DesWorkspaceUser`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/des-workspace-user.md) object

Item's owner.

#### `previewUrl` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

URL for the item's preview image, or null if its entity type has none. Relative URLs must be resolved against the appropriate workspace domain.

#### `tilePreviewUrl` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar

URL of an endpoint that returns the data for the item's preview tile, or null if its entity type has none. The response is not an image. Relative URLs must be resolved against the appropriate workspace domain.

#### `url` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

Relative URL of the item's page. Ensure you use the appropriate workspace domain when constructing the full URL.
