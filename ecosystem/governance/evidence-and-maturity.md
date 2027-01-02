# Evidence, Confidence and Capability Maturity

These dimensions must remain separate.

## Evidence types

| Label | Meaning |
|---|---|
| source-observed | Source code or assets directly inspected |
| behaviour-observed | Behaviour directly observed in a running implementation |
| visually-observed | Rendered output directly inspected |
| user-assessed | Explicit user feedback |
| inferred | Interpretation or hypothesis |
| unverified | Awaiting inspection or testing |

A record may contain several evidence types. Evidence labels describe what supports a claim; they do not automatically establish confidence.

## Confidence

- low: limited, indirect or ambiguous support.
- moderate: meaningful support with unresolved limitations.
- high: strong and corroborated support for the stated claim.

Confidence must be assigned per claim or record with rationale. It must not be inflated by repetition of the same underlying evidence.

## Capability maturity

1. concept — identified as a potentially reusable ability.
2. specified — purpose, behaviour, architecture and constraints documented.
3. prototype — working implementation exists.
4. tested — defined functional tests passed.
5. validated — functional, responsive, accessibility, failure and performance checks completed as applicable.
6. production-proven — used in a real production context with documented outcomes.

A maturity promotion requires evidence. A source-inspected project can justify a specified capability, but not a tested or production-proven label by itself.

## Validation dimensions

Track separately where relevant:
- functional behaviour;
- desktop layout and interaction;
- mobile and touch behaviour;
- keyboard and assistive technology;
- reduced-motion behaviour;
- performance and representative hardware;
- failure handling and fallback;
- maintainability and integration.

Performance claims must include device, browser, conditions, method and observed results.

## Status lifecycle

Suggested knowledge-record states:
- experimental;
- review;
- canonical;
- deprecated;
- archived.

Status is not the same as capability maturity. An experimental record may describe a tested prototype; a canonical record may still document an unvalidated capability if its limitations are explicit.

## Corrections and contradictions

Do not erase contradictory evidence. Record the conflict, compare context and test conditions, and state which conclusion is currently supported. Superseded records remain traceable.
