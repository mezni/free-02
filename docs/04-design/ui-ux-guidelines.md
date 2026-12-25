# UI/UX Guidelines

## Product experience
The portal is an enterprise operations workspace that complements the IDE experience. Prioritize
clarity, discoverability, status visibility and safe actions.

## Principles
- Consistent navigation and page structure.
- Clear distinction between visibility and permission to execute.
- Explicit environment labels (LOCAL/DEV/TEST/PROD).
- Show agent owner, version and publication status.
- Make execution status and correlation identifiers easy to inspect.
- Destructive or sensitive actions require confirmation and authorization.
- Accessible keyboard navigation, labels, focus states and contrast.
- Never display secret values.

## MVP 1
Build the visual shell and core page patterns with mock data. Keep API integration behind typed
service interfaces so mock implementations can be replaced without rewriting screens.
