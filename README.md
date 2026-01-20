# OpenTUI testRender Bug Reproduction

## Problem

When testing an OpenTUI React component that uses `useTerminalDimensions()` hook with the official `testRender` utility, the test fails with:

```
Error: Renderer not found.
```

## Expected Behavior

`testRender` from `@opentui/react/test-utils` should set up the renderer context so that hooks like `useTerminalDimensions()` can access the test renderer.

## Actual Behavior

Components that call `useTerminalDimensions()` (or any hook that uses `useRenderer()` internally) throw "Renderer not found" because the context is not accessible.

## Root Cause

The `test-utils` bundle creates its own `AppContext` via `createContext()`, which is a **different object** from the `AppContext` in the main `@opentui/react` bundle:

```javascript
// In test-utils.js - creates its own context
var AppContext = createContext({
  keyHandler: null,
  renderer: null
});
```

When `testRender` provides the renderer via this context, components using hooks from `@opentui/react` look in a different context instance and find nothing (the default `{ renderer: null }`).

## Reproduction

```bash
cd open-tui-bug
bun install
bun test
```

## Files

- `src/App.tsx` - Minimal component using `useTerminalDimensions()`
- `test/app.test.tsx` - Test using `testRender` that demonstrates the bug
- `src/index.tsx` - Entry point (proves the component works in production)

## Environment

- @opentui/react: 0.1.74
- @opentui/core: 0.1.74
- bun: 1.3.0
