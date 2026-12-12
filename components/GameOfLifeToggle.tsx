"use client";

import { useState, useEffect } from "react";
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

  if (!mounted) return null;

  return (
    <button
      type="button"
      aria-label={`${isPaused ? "play" : "pause"} background animation`}
      aria-pressed={isPaused}
      onClick={toggle}
      className="button button-float max-sm:min-w-0 max-sm:w-8 max-sm:!border max-sm:!px-0 max-sm:!py-1 sm:fixed sm:bottom-[67px] sm:right-8 sm:z-40"
    >
      <span aria-hidden="true" className="sm:hidden">{isPaused ? "▶" : "Ⅱ"}</span>
      <span className="hidden sm:inline">{isPaused ? "play" : "pause"}</span>
    </button>
  );
}
