"use client";

import { useCallback, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

type Tip = { text: string; x: number; y: number };

// Portaled to <body>: #out has backdrop-filter, which would make position:fixed relative to it.
// One floating tooltip for the whole grid; cells only carry a data-tip attribute.
export function GraphTooltip({ children }: { children: ReactNode }) {
  const [tip, setTip] = useState<Tip | null>(null);

  const show = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const cell = (event.target as HTMLElement).closest<HTMLElement>(
      "[data-tip]",
    );
    if (!cell) {
      setTip(null);
      return;
    }
    const rect = cell.getBoundingClientRect();
    setTip({
      text: cell.dataset.tip ?? "",
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  }, []);

  return (
    <div
      onPointerOver={show}
      onPointerDown={show}
      onPointerLeave={() => setTip(null)}
    >
      {children}
      {tip
        ? createPortal(
            <div
              role="tooltip"
              className="pointer-events-none fixed z-50 whitespace-nowrap border-2 border-dashed border-ink bg-surface px-2 py-1 text-xs text-ink"
              style={{
                left: Math.min(Math.max(tip.x, 90), window.innerWidth - 90),
                top: tip.y - 8,
                transform: "translate(-50%, -100%)",
              }}
            >
              {tip.text}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
