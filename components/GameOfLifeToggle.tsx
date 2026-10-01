"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  GAME_OF_LIFE_EVENT,
  initGameOfLifeState,
  isGameOfLifePaused,
  setGameOfLifePaused,
} from "@/lib/gameOfLife";

export function GameOfLifeToggle() {
  const [isPaused, setIsPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    initGameOfLifeState();
    setIsPaused(isGameOfLifePaused());
    setMounted(true);

    const sync = (event: Event) =>
      setIsPaused((event as CustomEvent<boolean>).detail);
    window.addEventListener(GAME_OF_LIFE_EVENT, sync);
    return () => window.removeEventListener(GAME_OF_LIFE_EVENT, sync);
  }, []);

  const toggle = () => {
    const nextPaused = !isPaused;
    setIsPaused(nextPaused);
    setGameOfLifePaused(nextPaused);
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