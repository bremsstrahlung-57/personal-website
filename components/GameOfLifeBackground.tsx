"use client";

import { useEffect, useRef } from "react";
import { initGameOfLifeState, isGameOfLifePaused } from "@/lib/gameOfLife";
import {
  BACKGROUND_EVENT,
  initBackgroundMode,
  type BackgroundMode,
} from "@/lib/background";

const CELL_SIZE = 14;
const LIFE_FRAME_MS = 230;
const FIELD_FRAME_MS = 32;

export function GameOfLifeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    initGameOfLifeState();
    isPausedRef.current = isGameOfLifePaused();
    const modeRef = { current: initBackgroundMode() };

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let running = false;
    let needsRedraw = true;
    let lastFrame = 0;
    let viewWidth = 0;
    let viewHeight = 0;
    let columns = 0;
    let rows = 0;
    let grid = new Uint8Array();
    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let strength = 0;
    let elapsed = 0;

    const seed = () => {
      strength = 0;
      if (modeRef.current !== "life") return;

      columns = Math.ceil(viewWidth / CELL_SIZE);
      rows = Math.ceil(viewHeight / CELL_SIZE);
      grid = new Uint8Array(columns * rows);

      for (let i = 0; i < grid.length; i += 1) {
        grid[i] = Math.random() > 0.78 ? 1 : 0;
      }
    };

    const resize = () => {
      viewWidth = canvas.clientWidth;
      viewHeight = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 8192 / Math.max(viewWidth, viewHeight));
      canvas.width = viewWidth * ratio;
      canvas.height = viewHeight * ratio;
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

    const drawMagnetic = () => {
      const spacing = 24;
      const radius = 200;
      context.beginPath();
      for (let y = spacing / 2; y < viewHeight; y += spacing) {
        for (let x = spacing / 2; x < viewWidth; x += spacing) {
          const dx = pointerX - x;
          const dy = pointerY - y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const pull = strength * Math.max(0, 1 - distance / radius);
          const base = 0.55 * Math.sin(x / 155 + elapsed / 4200) +
            0.65 * Math.cos(y / 120 - elapsed / 5600);
          let angle = base;
          if (pull > 0) {
            // A stroke has two equivalent ends. Turn the nearer one toward the cursor.
            const delta = Math.atan2(dy, dx) - base;
            angle += Math.atan(Math.tan(delta)) * (1 - (1 - pull) ** 3);
          }
          const length = 4 + 5 * pull;
          const halfX = Math.cos(angle) * length;
          const halfY = Math.sin(angle) * length;
          context.moveTo(x - halfX, y - halfY);
          context.lineTo(x + halfX, y + halfY);
        }
      }
      context.stroke();
    };

    const drawWaves = () => {
      context.beginPath();
      for (let y = -80; y < viewHeight + 80; y += 24) {
        for (let x = 0; x <= viewWidth + 8; x += 8) {
          const height = y +
            48 * Math.sin(x / 200 + y / 170 + elapsed / 7200) +
            26 * Math.cos(x / 105 - y / 100 - elapsed / 5300);
          if (x === 0) context.moveTo(x, height);
          else context.lineTo(x, height);
        }
      }
      context.stroke();
    };

    const render = () => {
      context.clearRect(0, 0, viewWidth, viewHeight);
      if (modeRef.current === "off") return;

      const dark = document.documentElement.classList.contains("dark");
      const ink = dark ? "235, 219, 178" : "40, 40, 40";
      if (modeRef.current === "magnetic" || modeRef.current === "waves") {
        const magnetic = modeRef.current === "magnetic";
        context.save();
        context.lineCap = "round";
        context.lineWidth = magnetic ? 1.6 : 1;
        context.strokeStyle = `rgba(${ink}, ${magnetic ? 0.26 : 0.18})`;
        if (magnetic) drawMagnetic();
        else drawWaves();
        context.restore();
        return;
      }

      context.fillStyle = `rgba(${ink}, ${dark ? 0.07 : 0.12})`;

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

    // Loop only runs while the animation is playing and the tab is visible.
    const draw = (time: number) => {
      const frameMs = modeRef.current === "life" ? LIFE_FRAME_MS : FIELD_FRAME_MS;
      if (time - lastFrame >= frameMs) {
        elapsed += Math.min(time - lastFrame, 64);
        strength += ((pointerActive ? 1 : 0) - strength) * 0.25;
        render();
        if (modeRef.current === "life") step();
        needsRedraw = false;
        lastFrame = time;
      }

      animationFrame = requestAnimationFrame(draw);
    };

    const sync = () => {
      canvas.style.maskImage =
        modeRef.current === "magnetic" || modeRef.current === "waves"
          ? "linear-gradient(to right, black, #0004 max(12%, 50% - 24rem), #0004 min(88%, 50% + 24rem), black)"
          : "none";
      const shouldRun =
        !document.hidden && modeRef.current !== "off" && !isPausedRef.current;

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

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY - canvas.getBoundingClientRect().top;
      pointerActive = true;
    };

    const clearPointer = () => {
      pointerActive = false;
    };

    const onResize = () => {
      resize();
      needsRedraw = true;
      sync();
    };

    const themeObserver = new MutationObserver(() => {
      needsRedraw = true;
      sync();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const updatePaused = (event: Event) => {
      isPausedRef.current = (event as CustomEvent<boolean>).detail;
      sync();
    };

    const updateMode = (event: Event) => {
      modeRef.current = (event as CustomEvent<BackgroundMode>).detail;
      context.clearRect(0, 0, viewWidth, viewHeight);
      seed();
      lastFrame = 0;
      needsRedraw = true;
      sync();
    };

    resize();
    sync();

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("blur", clearPointer);
    document.documentElement.addEventListener("pointerleave", clearPointer);
    const sizeObserver = new ResizeObserver(() => {
      if (canvas.clientWidth !== viewWidth || canvas.clientHeight !== viewHeight) onResize();
    });
    sizeObserver.observe(canvas);
    window.addEventListener("resize", onResize);
    window.addEventListener("game-of-life:pause-change", updatePaused);
    window.addEventListener(BACKGROUND_EVENT, updateMode);
    document.addEventListener("visibilitychange", sync);

    return () => {
      running = false;
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", clearPointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("game-of-life:pause-change", updatePaused);
      window.removeEventListener(BACKGROUND_EVENT, updateMode);
      document.removeEventListener("visibilitychange", sync);
      sizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="site-background pointer-events-none fixed inset-0 h-full w-full -z-10 opacity-90"
    />
  );
}
