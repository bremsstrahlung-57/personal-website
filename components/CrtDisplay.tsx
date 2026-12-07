"use client";

import { useEffect, useRef } from "react";
import { CRT_EVENT, isCrtOn } from "@/lib/crt";

export function CrtDisplay() {
  const displayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!displayRef.current) return;
    const display = displayRef.current;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let resolution: MediaQueryList | undefined;
    let flickerTimer: number;
    let tearTimer: number;
    let clearTearTimer: number;

    function updatePixelSize() {
      resolution?.removeEventListener("change", updatePixelSize);
      const dpr = window.devicePixelRatio || 1;
      display.style.setProperty("--crt-dot", `${1 / dpr}px`);
      resolution = window.matchMedia(`(resolution: ${dpr}dppx)`);
      resolution.addEventListener("change", updatePixelSize);
    }

    function flicker() {
      display.style.setProperty("--crt-jitter", `${Math.random() * 0.018}`);
      flickerTimer = window.setTimeout(flicker, 65 + Math.random() * 235);
    }

    function queueTear() {
      tearTimer = window.setTimeout(() => {
        display.style.setProperty("--crt-tear-y", `${12 + Math.random() * 76}%`);
        display.dataset.tear = "on";
        clearTearTimer = window.setTimeout(() => delete display.dataset.tear, 55);
        queueTear();
      }, 8000 + Math.random() * 12000);
    }

    function stop() {
      window.clearTimeout(flickerTimer);
      window.clearTimeout(tearTimer);
      window.clearTimeout(clearTearTimer);
      display.style.removeProperty("--crt-jitter");
      delete display.dataset.tear;
    }

    function sync() {
      stop();
      const running = isCrtOn() && !motion.matches && !document.hidden;
      display.dataset.running = String(running);
      if (running) {
        flicker();
        queueTear();
      }
    }

    updatePixelSize();
    sync();
    window.addEventListener(CRT_EVENT, sync);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      stop();
      resolution?.removeEventListener("change", updatePixelSize);
      window.removeEventListener(CRT_EVENT, sync);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div ref={displayRef} className="crt-display" aria-hidden="true">
      <div className="crt-raster" />
      <div className="crt-grain" />
      <div className="crt-refresh" />
      <div className="crt-tear" />
    </div>
  );
}
