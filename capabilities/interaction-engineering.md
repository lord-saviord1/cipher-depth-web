# Capability Module: Interaction Engineering

## Interaction contract
For every control define purpose, input method, state, feedback, persistence, error handling, accessibility semantics and success condition. A visual affordance without a working action is a defect.

## Input models
Support keyboard, pointer, touch and assistive technology. Do not rely on hover alone. Use native controls when possible. Provide visible focus, accessible names, labels and predictable tab order.

## State modelling
Model idle, hover, focus, active, disabled, loading, success and error states as appropriate. Prevent duplicate submissions. Disable or debounce only when it improves correctness; do not hide server failures.

## Forms
Use labels, clear required/optional indication, input types, validation and concise error messages. Preserve safe user input after recoverable failures. Confirm successful submission only after the server reports success.

## Navigation and overlays
Maintain focus when dialogs open and close. Support Escape where expected. Keep browser back/forward and direct URLs working. Avoid nested scroll traps. Ensure sticky navigation does not cover anchor targets.

## Persistence and offline
Choose local/session/server persistence based on user expectations and sensitivity. Do not store secrets in local storage. Explain offline state and reconcile safely when connectivity returns.

## Validation
Test keyboard-only operation, touch, focus, invalid input, repeated submission, network failure, reload, direct route entry, browser history and permission boundaries.
