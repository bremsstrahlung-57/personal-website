"use client";

import { useState } from "react";

export function GameOfLifeToggle() {
  const [isPaused, setIsPaused] = useState(false);

  const toggle = () => {
    setIsPaused((paused) => {
      const nextPaused = !paused;
      window.dispatchEvent(
        new CustomEvent("game-of-life:pause-change", { detail: nextPaused }),
      );
      return nextPaused;
    });
  };

  return (
    <button
      type="button"
      aria-pressed={isPaused}
      onClick={toggle}
      className="button mt-6 bg-white/80 px-3 py-2 text-xs backdrop-blur-sm dark:bg-[#111]/80 dark:text-[#e4e4e4]"
    >
      {isPaused ? "play life" : "pause life"}
    </button>
  );
}
