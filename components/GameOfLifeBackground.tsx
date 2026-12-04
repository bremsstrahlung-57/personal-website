"use client";

import { useEffect, useRef } from "react";
import { initGameOfLifeState, isGameOfLifePaused } from "@/lib/gameOfLife";
import {
  BACKGROUND_EVENT,
  initBackgroundMode,
  type BackgroundMode,
} from "@/lib/background";

type Particle = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
};
type FlowParticle = { x: number; y: number };

const CELL_SIZE = 14;
const LIFE_FRAME_MS = 280;
const DRIFT_FRAME_MS = 40;
const FLOW_FRAME_MS = 32;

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
    let columns = 0;
    let rows = 0;
    let grid = new Uint8Array();
    let particles: Particle[] = [];
    let flowParticles: FlowParticle[] = [];

    const seedParticles = () => {
      const count = Math.min(
        90,
        Math.max(
          36,
          Math.floor((window.innerWidth * window.innerHeight) / 24000),
        ),
      );
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: 1.8 + Math.random() * 1.2,
        speed: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const seedFlowParticles = () => {
      const count = Math.min(
        220,
        Math.max(
          100,
          Math.floor((window.innerWidth * window.innerHeight) / 10000),
        ),
      );
      flowParticles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
      }));
    };

    const seed = () => {
      columns = Math.ceil(window.innerWidth / CELL_SIZE);
      rows = Math.ceil(window.innerHeight / CELL_SIZE);
      grid = new Uint8Array(columns * rows);

      for (let i = 0; i < grid.length; i += 1) {
        grid[i] = Math.random() > 0.78 ? 1 : 0;
      }
      seedParticles();
      seedFlowParticles();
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
      if (modeRef.current === "off") return;

      const dark = document.documentElement.classList.contains("dark");
      context.fillStyle =
        modeRef.current === "drift"
          ? dark
            ? "rgba(235, 219, 178, 0.4)"
            : "rgba(40, 40, 40, 0.4)"
          : modeRef.current === "flow"
            ? dark
              ? "rgba(235, 219, 178, 0.24)"
              : "rgba(40, 40, 40, 0.24)"
            : dark
              ? "rgba(235, 219, 178, 0.07)"
              : "rgba(40, 40, 40, 0.12)";

      if (modeRef.current === "drift") {
        for (const particle of particles) {
          context.beginPath();
          context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          context.fill();
        }
        return;
      }

      if (modeRef.current === "flow") {
        for (const particle of flowParticles) {
          context.beginPath();
          context.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2);
          context.fill();
        }
        return;
      }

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

    const updateParticles = (time: number) => {
      for (const particle of particles) {
        particle.y -= particle.speed;
        particle.x += Math.sin(time / 1800 + particle.phase) * 0.08;
        if (particle.y < -2) {
          particle.y = window.innerHeight + 2;
          particle.x = Math.random() * window.innerWidth;
        }
      }
    };

    const drawFlow = (time: number) => {
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgba(0, 0, 0, 0.055)";
      context.fillRect(0, 0, window.innerWidth, window.innerHeight);
      context.globalCompositeOperation = "source-over";
      context.strokeStyle = document.documentElement.classList.contains("dark")
        ? "rgba(235, 219, 178, 0.24)"
        : "rgba(40, 40, 40, 0.24)";
      context.lineWidth = 1.2;

      for (const particle of flowParticles) {
        const angle =
          Math.sin(particle.x * 0.003 + time * 0.00015) * Math.PI +
          Math.cos(particle.y * 0.003 - time * 0.0001) * (Math.PI / 2);
        const nextX = particle.x + Math.cos(angle) * 1.6;
        const nextY = particle.y + Math.sin(angle) * 1.6;

        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(nextX, nextY);
        context.stroke();

        if (
          nextX < 0 ||
          nextX > window.innerWidth ||
          nextY < 0 ||
          nextY > window.innerHeight
        ) {
          particle.x = Math.random() * window.innerWidth;
          particle.y = Math.random() * window.innerHeight;
        } else {
          particle.x = nextX;
          particle.y = nextY;
        }
      }
    };

    // Loop only runs while the animation is playing and the tab is visible.
    const draw = (time: number) => {
      const frameMs =
        modeRef.current === "drift"
          ? DRIFT_FRAME_MS
          : modeRef.current === "flow"
            ? FLOW_FRAME_MS
            : LIFE_FRAME_MS;
      if (time - lastFrame >= frameMs) {
        if (modeRef.current === "flow") {
          drawFlow(time);
        } else {
          render();
        }
        if (modeRef.current === "life") step();
        if (modeRef.current === "drift") updateParticles(time);
        needsRedraw = false;
        lastFrame = time;
      }

      animationFrame = requestAnimationFrame(draw);
    };

    const sync = () => {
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
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      seed();
      lastFrame = 0;
      needsRedraw = true;
      sync();
    };

    resize();
    sync();

    window.addEventListener("resize", onResize);
    window.addEventListener("game-of-life:pause-change", updatePaused);
    window.addEventListener(BACKGROUND_EVENT, updateMode);
    document.addEventListener("visibilitychange", sync);

    return () => {
      running = false;
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("game-of-life:pause-change", updatePaused);
      window.removeEventListener(BACKGROUND_EVENT, updateMode);
      document.removeEventListener("visibilitychange", sync);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 opacity-90"
    />
  );
}
