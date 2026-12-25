import assert from "node:assert/strict";
import test from "node:test";

test("each load picks one animation and keeps it across remounts", async (t) => {
  t.after(() => delete globalThis.window);
  globalThis.window = { localStorage: { getItem: () => "drift" } };
  const random = t.mock.method(Math, "random");
  const modes = new Set();
  for (let i = 0; i < 3; i++) {
    random.mock.mockImplementation(() => i / 3);
    const { initBackgroundMode } = await import(`./background.ts?load=${i}`);
    const mode = initBackgroundMode();
    modes.add(mode);
    random.mock.mockImplementation(() => (1 - i / 3) % 1);
    assert.equal(initBackgroundMode(), mode);
  }
  assert.deepEqual(modes, new Set(["life", "magnetic", "waves"]));
});

test("only the opt-out persists until an animation is selected", async (t) => {
  t.after(() => delete globalThis.window);
  const storage = new Map();
  globalThis.window = new EventTarget();
  window.localStorage = {
    getItem: (key) => storage.get(key),
    setItem: (key, value) => storage.set(key, value),
    removeItem: (key) => storage.delete(key),
  };
  const original = await import("./background.ts");
  original.setBackgroundMode("off");
  const reload = await import("./background.ts?reload");
  assert.equal(reload.initBackgroundMode(), "off");
  let selected;
  window.addEventListener("background:change", (event) => {
    selected = event.detail;
  });
  reload.setBackgroundMode("magnetic");
  assert.equal(selected, "magnetic");
  assert.equal(reload.initBackgroundMode(), "magnetic");
  assert.equal(storage.has("background"), false);
});
