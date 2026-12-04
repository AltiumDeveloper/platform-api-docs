---
title: "SupEvalKitFilterInput"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/inputs/sup-eval-kit-filter-input"
bounded_context: "Supply"
kind: "inputs"
experimental: false
deprecated: false
---

# SupEvalKitFilterInput

Input for filtering evaluation kits by additional conditions.

### Member Of

[`supEvalKits`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/operations/queries/sup-eval-kits.md) query

```graphql
input SupEvalKitFilterInput {
  hasCompatibleSoftwareProjects: Boolean
  hasRefDesigns: Boolean
  publisherIds: [String!]
  statuses: [SupEvalKitStatus!]
}
```

### Fields

#### `hasCompatibleSoftwareProjects` · [`Boolean`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) scalar

Filter for evaluation kit that have any compatible software project associated if specified.

#### `hasRefDesigns` · [`Boolean`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/boolean.md) scalar

Filter for evaluation kit that have any valid reference design associated if specified.

#### `publisherIds` · [`[String!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) list scalar

Filter by a list of publisher (company) identifiers if specified.

#### `statuses` · [`[SupEvalKitStatus!]`](https://altiumdeveloper.github.io/platform-api-docs/reference/supply/types/enums/sup-eval-kit-status.md) list enum

Filter by evaluation kit statuses. Defaults to \[ACTIVE] when omitted. Provide a list to filter by those statuses, or an empty list or null to include all statuses.
