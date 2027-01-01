---
title: "GloScrPackageDependencyStatus"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/enums/glo-scr-package-dependency-status"
bounded_context: "Customization"
kind: "enums"
experimental: false
deprecated: false
---

# GloScrPackageDependencyStatus

### Member Of

[`GloScrPackageDependencyIssue`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-package-dependency-issue.md) object

```graphql
enum GloScrPackageDependencyStatus {
  INCOMPATIBLE
  MISSING
  NOT_CHECKED
}
```

### Values

#### `INCOMPATIBLE`

The available version does not match the requirement.

#### `MISSING`

No workspace or runner package provides it.

#### `NOT_CHECKED`

The requirement, its environment marker or the available version cannot be evaluated.
