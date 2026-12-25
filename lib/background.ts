const animations = ["life", "magnetic", "waves"] as const;
export type BackgroundMode = (typeof animations)[number] | "off";

export const BACKGROUND_EVENT = "background:change";
const BACKGROUND_KEY = "background";
let mode: BackgroundMode | undefined;

export function initBackgroundMode(): BackgroundMode {
  if (typeof window === "undefined") return "life";
  if (mode) return mode;

  try {
    if (window.localStorage.getItem(BACKGROUND_KEY) === "off") {
      mode = "off";
      return mode;
    }
  } catch {
    // Random selection also works without storage.
  }
  mode = animations[Math.floor(Math.random() * animations.length)];
  return mode;
}

export function getBackgroundMode() {
  return mode ?? "life";
}

export function setBackgroundMode(next: BackgroundMode) {
  mode = next;
  if (typeof window !== "undefined") {
    try {
      if (next === "off") window.localStorage.setItem(BACKGROUND_KEY, next);
      else window.localStorage.removeItem(BACKGROUND_KEY);
    } catch {
      // Keep the selection for this page even when storage is unavailable.
    }
    window.dispatchEvent(new CustomEvent(BACKGROUND_EVENT, { detail: next }));
  }
}
