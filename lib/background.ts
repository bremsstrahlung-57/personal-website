export type BackgroundMode = "life" | "drift" | "flow" | "off";

export const BACKGROUND_EVENT = "background:change";
const BACKGROUND_KEY = "background";
let mode: BackgroundMode = "flow";

export function initBackgroundMode(): BackgroundMode {
  if (typeof window === "undefined") return mode;

  try {
    const stored = window.localStorage.getItem(BACKGROUND_KEY);
    mode =
      stored === "life" ||
            stored === "drift" ||
            stored === "flow" ||
            stored === "off"
        ? stored
        : "flow";
  } catch {
    mode = "flow";
  }
  return mode;
}

export function getBackgroundMode() {
  return mode;
}

export function setBackgroundMode(next: BackgroundMode) {
  mode = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(BACKGROUND_KEY, next);
    } catch {
      // Keep the selection for this page even when storage is unavailable.
    }
    window.dispatchEvent(new CustomEvent(BACKGROUND_EVENT, { detail: next }));
  }
}
