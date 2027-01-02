# Capability Composition Architecture

**Status:** Specification; no composition engine implementation yet.

## Capability definition

A capability is a reusable ability to achieve a defined technical or experiential outcome. It is not merely a library, framework, technology name or code snippet.

## Relationship types

- **Dependency:** capability A requires capability B.
- **Composition:** capabilities cooperate to produce a larger behaviour.
- **Alternative:** different approaches solve a similar problem.
- **Conflict:** capabilities compete for resources or have incompatible behaviour.

## Resource ownership

Every substantial capability should declare:
- `owns`: state/resources it controls.
- `consumes`: inputs or resources it reads.
- `shared`: resources coordinated through an explicit shared contract.
- `must_not_control`: state outside its responsibility.

Example:

```yaml
id: capability.persistent-product-stage
resources:
  owns:
    - product-scene-state
    - product-transform
    - product-variant-state
  consumes:
    - product-model-assets
    - product-material-definitions
  shared:
    - camera
    - renderer
    - animation-scheduler
  must_not_control:
    - global-page-navigation
    - unrelated-dom-state
```

## Interface contracts

A capability interface should specify inputs, outputs, events, dependencies, lifecycle and failure behaviour. Contracts should be framework-neutral where possible, with implementation adapters for suitable frameworks.

## Composition procedure

1. Identify required experience behaviours.
2. Retrieve candidate capabilities.
3. Resolve dependency closure.
4. Identify alternatives.
5. Detect resource and behavioural conflicts.
6. Compare implementation strategies.
7. Define resource ownership and interfaces.
8. Establish performance and accessibility budgets.
9. Implement and validate the complete composition.
10. Record adoption, adaptation, rejection and measured outcomes.

## Conflict classes

- Resource conflicts: two systems attempt to own the camera or renderer.
- Rendering conflicts: several expensive effects exceed the rendering budget.
- State conflicts: multiple systems claim authority over product variant state.
- Motion conflicts: scroll, pointer and autonomous animation compete.
- Experience conflicts: background effects undermine product focus or readability.

Resolve conflicts in this order:
1. User and project requirements.
2. Accessibility and essential functionality.
3. Approved creative direction.
4. State and resource ownership.
5. Performance and runtime constraints.
6. Implementation convenience.

## Composition validation

Individual capabilities passing their tests does not prove the combined experience works. Validate interfaces, integration, whole-experience hierarchy, desktop/mobile behaviour, touch, reduced motion, failure paths and representative hardware.

## Example: product-led spatial storytelling

A possible composition may combine:
- Product asset reconstruction.
- Persistent product stage.
- Product variant state management.
- Scroll-to-scene coordination.
- Atmospheric environment.
- Responsive scene complexity.

This is a candidate pattern, not a default recommendation. A simpler editorial experience may be more suitable.
