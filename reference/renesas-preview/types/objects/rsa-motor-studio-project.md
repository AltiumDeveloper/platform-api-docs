---
title: "RsaMotorStudioProject"
url: "https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-project"
bounded_context: "Renesas (preview)"
kind: "objects"
experimental: true
deprecated: false
---

# RsaMotorStudioProject

**EXPERIMENTAL**

### Experimental

> **Caution:** Not production-ready. It may change or be removed without notice. See [Lifecycle](https://altiumdeveloper.github.io/platform-api-docs/guides/lifecycle.md).

### Returned By

[`rsaMotorStudioProjectById`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/operations/queries/rsa-motor-studio-project-by-id.md) query · [`rsaMotorStudioProjects`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/operations/queries/rsa-motor-studio-projects.md) query · [`rsaMotorStudioProjectsByIds`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/operations/queries/rsa-motor-studio-projects-by-ids.md) query

### Member Of

[`RsaMotorStudioCreateProjectPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-create-project-payload.md) object · [`RsaMotorStudioTuning`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-tuning.md) object · [`RsaMotorStudioUpdateProjectPayload`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-update-project-payload.md) object · [`SolSolution`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/sol-solution.md) object

```graphql
type RsaMotorStudioProject {
  createdAt: DateTime!
  createdBy: DesWorkspaceUser!
  createdById: ID! @deprecated
  description: String
  folderId: String!
  id: ID!
  modifiedAt: DateTime
  modifiedBy: DesWorkspaceUser
  modifiedById: ID @deprecated
  monitorAndControlConfigs: [RsaMotorStudioMonitorAndControlConfig!]!
  name: String!
  parentSolutions: [SolSolution!]!
  scopeCaptures: [RsaMotorStudioScopeCapture!]!
  scopeConfigs: [RsaMotorStudioScopeConfig!]!
  tunings: [RsaMotorStudioTuning!]!
  variableSets: [RsaMotorStudioVariableSet!]!
}
```

### Fields

#### `createdAt` · [`DateTime!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) non-null scalar **EXPERIMENTAL**

#### `createdBy` · [`DesWorkspaceUser!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/des-workspace-user.md) non-null object Platform **EXPERIMENTAL**

#### `description` · [`String`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) scalar **EXPERIMENTAL**

#### `folderId` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar **EXPERIMENTAL**

#### `id` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) non-null scalar

#### `modifiedAt` · [`DateTime`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/date-time.md) scalar **EXPERIMENTAL**

#### `modifiedBy` · [`DesWorkspaceUser`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/des-workspace-user.md) object Platform **EXPERIMENTAL**

#### `monitorAndControlConfigs` · [`[RsaMotorStudioMonitorAndControlConfig!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-monitor-and-control-config.md) non-null object **EXPERIMENTAL**

Collection of monitor and control configurations associated with the motor studio project.

#### `name` · [`String!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/string.md) non-null scalar **EXPERIMENTAL**

#### `parentSolutions` · [`[SolSolution!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/platform/types/objects/sol-solution.md) non-null object Platform **EXPERIMENTAL**

Parent solutions linked to this motor studio project.

#### `scopeCaptures` · [`[RsaMotorStudioScopeCapture!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-scope-capture.md) non-null object **EXPERIMENTAL**

Collection of scope captures associated with the motor studio project.

#### `scopeConfigs` · [`[RsaMotorStudioScopeConfig!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-scope-config.md) non-null object **EXPERIMENTAL**

Collection of scope configurations associated with the motor studio project.

#### `tunings` · [`[RsaMotorStudioTuning!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-tuning.md) non-null object **EXPERIMENTAL**

Collection of tunings linked with the motor studio project.

#### `variableSets` · [`[RsaMotorStudioVariableSet!]!`](https://altiumdeveloper.github.io/platform-api-docs/reference/renesas-preview/types/objects/rsa-motor-studio-variable-set.md) non-null object **EXPERIMENTAL**

Collection of variable sets associated with the motor studio project.

#### Deprecated

#### `createdById` · [`ID!`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) **DEPRECATED** non-null scalar **EXPERIMENTAL**

> **Deprecated:** Fields play a technical role for schema stitching purposes.

#### `modifiedById` · [`ID`](https://altiumdeveloper.github.io/platform-api-docs/reference/common/types/scalars/id.md) **DEPRECATED** scalar **EXPERIMENTAL**

> **Deprecated:** Fields play a technical role for schema stitching purposes.
