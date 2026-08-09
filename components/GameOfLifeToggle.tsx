"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

export function GameOfLifeToggle() {
  const [isPaused, setIsPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggle = () => {
    setIsPaused((paused) => {
      const nextPaused = !paused;
      window.dispatchEvent(
        new CustomEvent("game-of-life:pause-change", { detail: nextPaused }),
      );
      return nextPaused;
    });
  };

  const button = (
    <button
      type="button"
      aria-pressed={isPaused}
      onClick={toggle}
      className="button fixed bottom-[67px] right-5 z-40 bg-surface/80 px-3 py-2 text-xs shadow-md backdrop-blur-sm text-ink sm:right-8"
    >
      {isPaused ? "play life" : "pause life"}
    </button>
  );

  if (!mounted) {
    return null;
  }

  return createPortal(button, document.body);
}