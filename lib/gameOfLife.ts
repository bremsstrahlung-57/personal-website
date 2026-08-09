export const GAME_OF_LIFE_PAUSED_KEY = "game-of-life:paused";
export const GAME_OF_LIFE_EVENT = "game-of-life:pause-change";

let paused = false;

export function initGameOfLifeState() {
  if (typeof window === "undefined") return;
  paused = window.localStorage.getItem(GAME_OF_LIFE_PAUSED_KEY) === "1";
}

export function isGameOfLifePaused() {
  return paused;
}

export function setGameOfLifePaused(next: boolean) {
  paused = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(GAME_OF_LIFE_PAUSED_KEY, next ? "1" : "0");
    window.dispatchEvent(
      new CustomEvent(GAME_OF_LIFE_EVENT, { detail: next }),
    );
  }
}