"use client";

import { useEffect, useRef } from "react";
import { initGameOfLifeState, isGameOfLifePaused } from "@/lib/gameOfLife";

const CELL_SIZE = 14;
const FRAME_MS = 140;

export function GameOfLifeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    initGameOfLifeState();
    isPausedRef.current = isGameOfLifePaused();

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let running = false;
    let needsRedraw = true;
    let lastFrame = 0;
    let columns = 0;
    let rows = 0;
    let grid = new Uint8Array();

    const seed = () => {
      columns = Math.ceil(window.innerWidth / CELL_SIZE);
      rows = Math.ceil(window.innerHeight / CELL_SIZE);
      grid = new Uint8Array(columns * rows);

      for (let i = 0; i < grid.length; i += 1) {
        grid[i] = Math.random() > 0.78 ? 1 : 0;
      }
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      seed();
    };

    const neighbors = (x: number, y: number) => {
      let count = 0;

      for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
        for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
          if (offsetX === 0 && offsetY === 0) continue;

          const nextX = (x + offsetX + columns) % columns;
          const nextY = (y + offsetY + rows) % rows;
          count += grid[nextY * columns + nextX];
        }
      }

      return count;
    };

    const step = () => {
      const next = new Uint8Array(grid.length);

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          const index = y * columns + x;
          const alive = grid[index] === 1;
          const count = neighbors(x, y);
          next[index] = count === 3 || (alive && count === 2) ? 1 : 0;
        }
      }

      grid = next;
    };

    const render = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.fillStyle = document.documentElement.classList.contains("dark")
        ? "rgba(235, 219, 178, 0.07)"
        : "rgba(40, 40, 40, 0.12)";

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          if (grid[y * columns + x] === 1) {
            context.fillRect(
              x * CELL_SIZE,
              y * CELL_SIZE,
              CELL_SIZE - 2,
              CELL_SIZE - 2,
            );
          }
        }
      }
    };

    // Loop only runs while the simulation is playing and the tab is visible.
    const draw = (time: number) => {
      if (time - lastFrame >= FRAME_MS) {
        render();
        step();
        needsRedraw = false;
        lastFrame = time;
      }

      animationFrame = requestAnimationFrame(draw);
    };

    const sync = () => {
      const shouldRun = !isPausedRef.current && !document.hidden;

      if (shouldRun && !running) {
        running = true;
        animationFrame = requestAnimationFrame(draw);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(animationFrame);
      }

      if (!running && needsRedraw) {
        render();
        needsRedraw = false;
      }
    };

    const onResize = () => {
      resize();
      needsRedraw = true;
      sync();
    };

    const updatePaused = (event: Event) => {
      isPausedRef.current = (event as CustomEvent<boolean>).detail;
      sync();
    };

    resize();
    sync();

    window.addEventListener("resize", onResize);
    window.addEventListener("game-of-life:pause-change", updatePaused);
    document.addEventListener("visibilitychange", sync);

    return () => {
      running = false;
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("game-of-life:pause-change", updatePaused);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 opacity-45"
    />
  );
}
