"use client";

import { useEffect, useRef, useState } from "react";

const tones = " .:;=+*#%@";
const columns = 101;
const rows = 25;

function scene(tilt: number, light: number, wireframe: boolean, phase: number) {
  const cos = Math.cos(tilt);
  const sin = Math.sin(tilt);
  const lines = [];

  for (let row = 0; row < rows; row++) {
    let planet = "";
    let rings = "";
    let sky = "";
    for (let col = 0; col < columns; col++) {
      const x = (col - 50) / 19;
      const y = (row - 12) / 10;
      const u = x * cos - y * sin;
      const v = x * sin + y * cos;
      const radius = Math.hypot(u, v / 0.24);
      const depth = 1 - x * x - y * y;
      // The lower half of the ring passes in front of the planet.
      const ring = (v > 0 || depth < 0) && radius > 1.26 && radius < 2.2;
      let body = " ";
      let band = " ";
      let star = " ";

      if (ring && (radius < 1.82 || radius > 1.91)) {
        band = wireframe
          ? (Math.cos(radius * 28) > 0 ? "+" : ".")
          : radius > 1.91 ? ":" : radius > 1.55 ? "#" : "=";
      } else if (depth >= 0) {
        const z = Math.sqrt(depth);
        const longitude = Math.atan2(u, z) - phase;
        const latitude = v - 0.24 * z + 0.04 * Math.sin(3 * longitude + v * 5);
        const brightness = 0.48 + 0.38 * z + light * u - 0.39 * v;
        const clouds = 0.1 * Math.sin(latitude * 23) + 0.06 * Math.sin(latitude * 51);
        const tone = Math.round((brightness + clouds) * 8);
        const grid = Math.sin(longitude * 9);
        body = wireframe
          ? depth < 0.12 || Math.abs(grid) < 0.24 ? "+" : Math.abs(Math.sin(latitude * 12)) < 0.45 ? "-" : " "
          : tones[Math.max(1, Math.min(9, tone))];
      } else if (radius > 2.35) {
        const seed = (col * col * 71 + row * 379 + col * row * 13 + 83) % 997;
        star = seed < 3 ? "*" : seed < 8 ? "+" : seed < 25 ? "." : " ";
      }
      planet += body;
      rings += band;
      sky += star;
    }
    lines.push([planet, rings, sky]);
  }
  return lines;
}

export function TextPlanet() {
  const [wireframe, setWireframe] = useState(false);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [phase, setPhase] = useState(0);
  const [pluto, setPluto] = useState(false);
  const [paused, setPaused] = useState(false);
  const planet = useRef<HTMLButtonElement>(null);
  const taps = useRef<number[]>([]);
  const idle = !position && !pluto && !paused;

  useEffect(() => {
    const button = planet.current;
    if (!button || !idle) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    function update() {
      window.clearInterval(timer);
      if (visible && !motion.matches && !document.hidden) {
        timer = window.setInterval(() => setPhase(value => value + 0.032), 80);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(button);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      window.clearInterval(timer);
    };
  }, [idle]);

  useEffect(() => {
    let keys = "";
    function listen(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey ||
          document.querySelector("dialog[open], [role=dialog]") ||
          (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.matches("input, textarea, select")))) return;
      keys = (keys + event.key.toLowerCase()).slice(-5);
      if (keys === "pluto") {
        setPluto(value => !value);
        planet.current?.scrollIntoView({ block: "nearest" });
      }
    }
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  function toggleView() {
    const now = performance.now();
    taps.current = [...taps.current.filter(time => now - time < 1000), now];
    if (pluto || taps.current.length === 3) {
      taps.current = [];
      setPluto(!pluto);
    } else {
      setWireframe(!wireframe);
    }
  }

  const tilt = 0.28 + (position ? position.y * 0.14 : Math.sin(phase) * 0.09);
  const lines = scene(tilt, position ? position.x * 0.7 : -0.35, wireframe, phase);

  return (
    <div className="relative mx-auto mb-4 max-w-[32rem]">
      <button
        ref={planet}
        type="button"
        aria-label={pluto ? "Pluto. Return to Saturn" : "Wireframe view of Saturn"}
        aria-pressed={pluto ? undefined : wireframe}
        title={pluto ? "Return to Saturn" : wireframe ? "Shade Saturn" : "Show Saturn as a wireframe"}
        className="block w-full cursor-crosshair border-0 bg-transparent p-0 shadow-none"
        onClick={toggleView}
        onPointerLeave={() => setPosition(null)}
        onPointerCancel={() => setPosition(null)}
        onPointerMove={(event) => {
          if (event.pointerType === "touch" || pluto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          setPosition({
            x: 2 * (event.clientX - bounds.left) / bounds.width - 1,
            y: 2 * (event.clientY - bounds.top) / bounds.height - 1,
          });
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 505 238" className="block w-full" fontFamily="monospace" fontSize="9" xmlSpace="preserve">
          {pluto && (
            <g fill="var(--gb-ink)" textAnchor="middle" fontSize="13">
              <text x="252" y="86">.---.</text>
              <text x="252" y="99">(: ♥ .)</text>
              <text x="252" y="112">'---'</text>
              <text x="252" y="146">still a planet in my book.</text>
            </g>
          )}
          {["var(--gb-ink)", "var(--gb-accent)", "var(--gb-muted)"].map((color, layer) => (
            pluto && layer !== 2 ? null :
            <g key={color} fill={color}>
              {lines.map((line, row) => (
                <text key={row} x="0" y={9 + row * 9.5} textLength="505" lengthAdjust="spacingAndGlyphs">
                  {line[layer].replaceAll(" ", "\u00a0")}
                </text>
              ))}
            </g>
          ))}
        </svg>
      </button>
      {!pluto && (
        <button
          type="button"
          className="absolute bottom-0 right-0 min-h-8 min-w-8 border-0 bg-transparent p-1 text-xs text-muted shadow-none hover:text-ink motion-reduce:hidden"
          aria-label={paused ? "Resume rotation" : "Pause rotation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      )}
    </div>
  );
}
