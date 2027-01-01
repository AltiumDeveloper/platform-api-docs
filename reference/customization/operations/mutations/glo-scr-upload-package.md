---
title: "gloScrUploadPackage"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/customization/operations/mutations/glo-scr-upload-package"
bounded_context: "Customization"
kind: "mutations"
experimental: false
deprecated: false
---

# gloScrUploadPackage

Uploads one Python package file (.whl) to the workspace. Upload the file through File/Upload first, then pass the returned token together with the original file name.

### Type

#### [`GloScrUploadPackagePayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/objects/glo-scr-upload-package-payload.md) object

```graphql
gloScrUploadPackage(
  input: GloScrUploadPackageInput!
): GloScrUploadPackagePayload!
```

### Arguments

#### `input` · [`GloScrUploadPackageInput!`](https://altiumdeveloper.github.io/platform-api-docs/reference/customization/types/inputs/glo-scr-upload-package-input.md) non-null input
