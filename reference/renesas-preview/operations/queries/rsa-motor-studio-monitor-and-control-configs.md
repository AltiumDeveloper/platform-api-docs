---
title: "rsaMotorStudioMonitorAndControlConfigs"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/operations/queries/rsa-motor-studio-monitor-and-control-configs"
bounded_context: "Renesas (preview)"
kind: "queries"
experimental: true
deprecated: false
---

# rsaMotorStudioMonitorAndControlConfigs

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

List existing monitor and control configs for a project.

### Type

#### [`RsaMotorStudioMonitorAndControlConfig`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-monitor-and-control-config.md) object **EXPERIMENTAL**

```graphql
rsaMotorStudioMonitorAndControlConfigs(
  projectId: ID!
): [RsaMotorStudioMonitorAndControlConfig!]!
```

### Arguments

#### `projectId` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar
