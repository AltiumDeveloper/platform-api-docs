---
title: "OtaPackageHash"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package-hash"
bounded_context: "Over-the-Air Updates"
kind: "objects"
experimental: false
deprecated: false
---

# OtaPackageHash

A checksum of an OTA package binary, used for Uptane target metadata.

### Common Data Model

- [Package Hash](https://w3id.org/altium/cdm/ota/PackageHash) — Package Hash is a checksum of a package binary, used for Uptane target metadata.
  - IRI: [`https://w3id.org/altium/cdm/ota/PackageHash`](https://w3id.org/altium/cdm/ota/PackageHash)

### Member Of

[`OtaPackage`](https://altiumdeveloper.github.io/platform-api-docs/reference/over-the-air-updates/types/objects/ota-package.md) object

```graphql
type OtaPackageHash {
  algorithm: String!
  value: String!
}
```

### Fields

#### `algorithm` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The lowercase hash algorithm identifier, for example \*sha256\* or \*sha512\*.

#### `value` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar

The hash value encoded as hexadecimal characters. Its length matches the digest length of the algorithm (64 characters for \*sha256\*, 128 for \*sha512\*).
