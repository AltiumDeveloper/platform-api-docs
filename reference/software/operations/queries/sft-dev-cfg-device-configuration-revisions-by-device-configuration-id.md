---
title: "sftDevCfgDeviceConfigurationRevisionsByDeviceConfigurationId"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/software/operations/queries/sft-dev-cfg-device-configuration-revisions-by-device-configuration-id"
bounded_context: "Software"
kind: "queries"
experimental: false
deprecated: false
---

# sftDevCfgDeviceConfigurationRevisionsByDeviceConfigurationId

Gets revisions of given device configuration.

### Type

#### [`SftDevCfgDeviceConfigurationRevision`](https://altiumdeveloper.github.io/platform-api-docs/reference/software/types/objects/sft-dev-cfg-device-configuration-revision.md) object

```graphql
sftDevCfgDeviceConfigurationRevisionsByDeviceConfigurationId(
  id: ID!
): [SftDevCfgDeviceConfigurationRevision!]!
```

### Arguments

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
