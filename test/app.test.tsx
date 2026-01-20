import { test, expect, afterEach } from "bun:test";
import { testRender } from "@opentui/react/test-utils";
import { App } from "../src/App";

/**
 * Minimal reproduction of OpenTUI testRender bug.
 *
 * BUG: When using testRender to test a component that calls useTerminalDimensions(),
 * the test fails with "Renderer not found" error.
 *
 * EXPECTED: testRender should set up the renderer context so that hooks like
 * useTerminalDimensions() can access it.
 *
 * ACTUAL: The component throws "Renderer not found" because testRender's
 * AppContext is different from the one used by @opentui/react hooks.
 */

let testSetup: Awaited<ReturnType<typeof testRender>>;

afterEach(() => {
  if (testSetup) {
    testSetup.renderer.destroy();
  }
});

test("component using useTerminalDimensions should render", async () => {
  // This should work but fails with "Renderer not found"
  testSetup = await testRender(<App />, {
    width: 80,
    height: 24,
  });

  await testSetup.renderOnce();
  const frame = testSetup.captureCharFrame();

  // Expected: frame contains "Terminal: 80x24"
  // Actual: throws "Renderer not found" before we get here
  expect(frame).toContain("80x24");
});
