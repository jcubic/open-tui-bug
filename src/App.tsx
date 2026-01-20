import { useTerminalDimensions } from "@opentui/react";

/**
 * Minimal component that uses useTerminalDimensions hook.
 * This should work in production but fails in tests due to
 * testRender not properly providing the renderer context.
 */
export function App() {
  const { width, height } = useTerminalDimensions();

  return <text>Terminal: {width}x{height}</text>;
}
