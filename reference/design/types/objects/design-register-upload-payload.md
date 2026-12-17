---
title: "DesignRegisterUploadPayload"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/design-register-upload-payload"
bounded_context: "Design"
kind: "objects"
experimental: true
deprecated: false
---

# DesignRegisterUploadPayload

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Returned By

[`designRegisterUpload`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/operations/mutations/design-register-upload.md) mutation

```graphql
type DesignRegisterUploadPayload {
  designUploadResult: UploadRegistrationResult
}
```

### Fields

#### `designUploadResult` · [`UploadRegistrationResult`](https://altiumdeveloper.github.io/platform-api-docs/reference/design/types/objects/upload-registration-result.md) object

The registration result containing the identifier of the uploaded design.
